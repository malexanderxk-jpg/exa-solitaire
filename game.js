//region block: polyfills
if (typeof Math.imul === 'undefined') {
  Math.imul = function imul(a, b) {
    return (a & 4.29490176E9) * (b & 65535) + (a & 65535) * (b | 0) | 0;
  };
}
if (typeof ArrayBuffer.isView === 'undefined') {
  ArrayBuffer.isView = function (a) {
    return a != null && a.__proto__ != null && a.__proto__.__proto__ === Int8Array.prototype.__proto__;
  };
}
if (typeof Array.prototype.fill === 'undefined') {
  // Polyfill from https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fill#Polyfill
  Object.defineProperty(Array.prototype, 'fill', {value: function (value) {
    // Steps 1-2.
    if (this == null) {
      throw new TypeError('this is null or not defined');
    }
    var O = Object(this); // Steps 3-5.
    var len = O.length >>> 0; // Steps 6-7.
    var start = arguments[1];
    var relativeStart = start >> 0; // Step 8.
    var k = relativeStart < 0 ? Math.max(len + relativeStart, 0) : Math.min(relativeStart, len); // Steps 9-10.
    var end = arguments[2];
    var relativeEnd = end === undefined ? len : end >> 0; // Step 11.
    var finalValue = relativeEnd < 0 ? Math.max(len + relativeEnd, 0) : Math.min(relativeEnd, len); // Step 12.
    while (k < finalValue) {
      O[k] = value;
      k++;
    }
    ; // Step 13.
    return O;
  }});
}
[Int8Array, Int16Array, Uint16Array, Int32Array, Float32Array, Float64Array].forEach(function (TypedArray) {
  if (typeof TypedArray.prototype.fill === 'undefined') {
    Object.defineProperty(TypedArray.prototype, 'fill', {value: Array.prototype.fill});
  }
});
if (typeof Math.clz32 === 'undefined') {
  Math.clz32 = function (log, LN2) {
    return function (x) {
      var asUint = x >>> 0;
      if (asUint === 0) {
        return 32;
      }
      return 31 - (log(asUint) / LN2 | 0) | 0; // the "| 0" acts like math.floor
    };
  }(Math.log, Math.LN2);
}
if (typeof Math.hypot === 'undefined') {
  Math.hypot = function () {
    var y = 0;
    var length = arguments.length;
    for (var i = 0; i < length; i++) {
      if (arguments[i] === Infinity || arguments[i] === -Infinity) {
        return Infinity;
      }
      y += arguments[i] * arguments[i];
    }
    return Math.sqrt(y);
  };
}
if (typeof String.prototype.endsWith === 'undefined') {
  Object.defineProperty(String.prototype, 'endsWith', {value: function (searchString, position) {
    var subjectString = this.toString();
    if (position === undefined || position > subjectString.length) {
      position = subjectString.length;
    }
    position -= searchString.length;
    var lastIndex = subjectString.indexOf(searchString, position);
    return lastIndex !== -1 && lastIndex === position;
  }});
}
//endregion
//region block: imports
var imul_0 = Math.imul;
var isView = ArrayBuffer.isView;
var clz32 = Math.clz32;
var hypot = Math.hypot;
//endregion
//region block: pre-declaration
initMetadataForInterface(CharSequence, 'CharSequence');
initMetadataForInterface(Comparable, 'Comparable');
initMetadataForClass(Number_0, 'Number');
initMetadataForClass(Error_0, 'Error', Error_init_$Create$, Error);
initMetadataForClass(IrLinkageError, 'IrLinkageError', VOID, Error_0);
initMetadataForInterface(Sequence, 'Sequence');
initMetadataForClass(asSequence$$inlined$Sequence$1, VOID, VOID, VOID, [Sequence]);
initMetadataForClass(asIterable$$inlined$Iterable$1);
initMetadataForClass(Char, 'Char', VOID, VOID, [Comparable]);
initMetadataForInterface(Collection, 'Collection');
initMetadataForInterface(KtList, 'List', VOID, VOID, [Collection]);
initMetadataForInterface(Entry, 'Entry');
initMetadataForInterface(KtMap, 'Map');
initMetadataForInterface(KtSet, 'Set', VOID, VOID, [Collection]);
initMetadataForInterface(MutableIterable, 'MutableIterable');
initMetadataForCompanion(Companion);
initMetadataForClass(Enum, 'Enum', VOID, VOID, [Comparable]);
initMetadataForCompanion(Companion_0);
initMetadataForClass(Long, 'Long', VOID, Number_0, [Number_0, Comparable]);
initMetadataForInterface(FunctionAdapter, 'FunctionAdapter');
initMetadataForObject(DoubleCompanionObject, 'DoubleCompanionObject');
initMetadataForObject(Digit, 'Digit');
initMetadataForInterface(Comparator, 'Comparator');
initMetadataForObject(Unit, 'Unit');
initMetadataForClass(AbstractCollection, 'AbstractCollection', VOID, VOID, [Collection]);
initMetadataForClass(AbstractMutableCollection, 'AbstractMutableCollection', VOID, AbstractCollection, [AbstractCollection, MutableIterable, Collection]);
initMetadataForClass(IteratorImpl, 'IteratorImpl');
initMetadataForClass(ListIteratorImpl, 'ListIteratorImpl', VOID, IteratorImpl);
initMetadataForClass(AbstractMutableList, 'AbstractMutableList', VOID, AbstractMutableCollection, [AbstractMutableCollection, KtList, MutableIterable, Collection]);
initMetadataForClass(AbstractMap, 'AbstractMap', VOID, VOID, [KtMap]);
initMetadataForClass(AbstractMutableMap, 'AbstractMutableMap', VOID, AbstractMap, [AbstractMap, KtMap]);
initMetadataForClass(AbstractMutableSet, 'AbstractMutableSet', VOID, AbstractMutableCollection, [AbstractMutableCollection, KtSet, MutableIterable, Collection]);
initMetadataForCompanion(Companion_1);
initMetadataForInterface(RandomAccess, 'RandomAccess');
initMetadataForClass(ArrayList, 'ArrayList', ArrayList_init_$Create$, AbstractMutableList, [AbstractMutableList, KtList, MutableIterable, Collection, RandomAccess]);
initMetadataForClass(HashMap, 'HashMap', HashMap_init_$Create$, AbstractMutableMap, [AbstractMutableMap, KtMap]);
initMetadataForClass(HashMapEntrySetBase, 'HashMapEntrySetBase', VOID, AbstractMutableSet, [KtSet, MutableIterable, Collection, AbstractMutableSet]);
initMetadataForClass(HashMapEntrySet, 'HashMapEntrySet', VOID, HashMapEntrySetBase);
initMetadataForClass(HashSet, 'HashSet', HashSet_init_$Create$, AbstractMutableSet, [AbstractMutableSet, KtSet, MutableIterable, Collection]);
initMetadataForCompanion(Companion_2);
initMetadataForClass(Itr, 'Itr');
initMetadataForClass(KeysItr, 'KeysItr', VOID, Itr);
initMetadataForClass(EntriesItr, 'EntriesItr', VOID, Itr);
initMetadataForClass(EntryRef, 'EntryRef', VOID, VOID, [Entry]);
function containsAllEntries(m) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(m, Collection)) {
      tmp = m.r();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var _iterator__ex2g4s = m.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var entry = element;
      var tmp_0;
      if (!(entry == null) ? isInterface(entry, Entry) : false) {
        tmp_0 = this.t5(entry);
      } else {
        tmp_0 = false;
      }
      if (!tmp_0) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
    }
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
}
initMetadataForInterface(InternalMap, 'InternalMap');
initMetadataForClass(InternalHashMap, 'InternalHashMap', InternalHashMap_init_$Create$, VOID, [InternalMap]);
initMetadataForClass(LinkedHashMap, 'LinkedHashMap', LinkedHashMap_init_$Create$, HashMap, [HashMap, KtMap]);
initMetadataForClass(LinkedHashSet, 'LinkedHashSet', LinkedHashSet_init_$Create$, HashSet, [HashSet, KtSet, MutableIterable, Collection]);
initMetadataForInterface(Continuation, 'Continuation');
initMetadataForClass(InterceptedCoroutine, 'InterceptedCoroutine', VOID, VOID, [Continuation]);
initMetadataForClass(CoroutineImpl, 'CoroutineImpl', VOID, InterceptedCoroutine, [InterceptedCoroutine, Continuation]);
initMetadataForObject(CompletedContinuation, 'CompletedContinuation', VOID, VOID, [Continuation]);
initMetadataForClass(createCoroutineUnintercepted$$inlined$createCoroutineFromSuspendFunction$1, VOID, VOID, CoroutineImpl);
initMetadataForClass(Exception, 'Exception', Exception_init_$Create$, Error);
initMetadataForClass(RuntimeException, 'RuntimeException', RuntimeException_init_$Create$, Exception);
initMetadataForClass(IllegalArgumentException, 'IllegalArgumentException', IllegalArgumentException_init_$Create$, RuntimeException);
initMetadataForClass(IllegalStateException, 'IllegalStateException', IllegalStateException_init_$Create$, RuntimeException);
initMetadataForClass(UnsupportedOperationException, 'UnsupportedOperationException', UnsupportedOperationException_init_$Create$, RuntimeException);
initMetadataForClass(NoSuchElementException, 'NoSuchElementException', NoSuchElementException_init_$Create$, RuntimeException);
initMetadataForClass(IndexOutOfBoundsException, 'IndexOutOfBoundsException', IndexOutOfBoundsException_init_$Create$, RuntimeException);
initMetadataForClass(ConcurrentModificationException, 'ConcurrentModificationException', ConcurrentModificationException_init_$Create$, RuntimeException);
initMetadataForClass(ArithmeticException, 'ArithmeticException', ArithmeticException_init_$Create$, RuntimeException);
initMetadataForClass(NumberFormatException, 'NumberFormatException', NumberFormatException_init_$Create$, IllegalArgumentException);
initMetadataForClass(NullPointerException, 'NullPointerException', NullPointerException_init_$Create$, RuntimeException);
initMetadataForClass(NoWhenBranchMatchedException, 'NoWhenBranchMatchedException', NoWhenBranchMatchedException_init_$Create$, RuntimeException);
initMetadataForClass(ClassCastException, 'ClassCastException', ClassCastException_init_$Create$, RuntimeException);
initMetadataForInterface(KProperty1, 'KProperty1');
initMetadataForClass(StringBuilder, 'StringBuilder', StringBuilder_init_$Create$_0, VOID, [CharSequence]);
initMetadataForCompanion(Companion_3);
initMetadataForClass(Regex, 'Regex');
initMetadataForClass(MatchGroup, 'MatchGroup');
initMetadataForClass(findNext$1$groups$1, VOID, VOID, AbstractCollection, [Collection, AbstractCollection]);
initMetadataForClass(findNext$1);
initMetadataForClass(sam$kotlin_Comparator$0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(AbstractIterator, 'AbstractIterator');
initMetadataForClass(IteratorImpl_0, 'IteratorImpl');
initMetadataForClass(ListIteratorImpl_0, 'ListIteratorImpl', VOID, IteratorImpl_0);
initMetadataForCompanion(Companion_4);
initMetadataForClass(AbstractList, 'AbstractList', VOID, AbstractCollection, [AbstractCollection, KtList]);
initMetadataForCompanion(Companion_5);
initMetadataForCompanion(Companion_6);
initMetadataForCompanion(Companion_7);
initMetadataForClass(ArrayDeque, 'ArrayDeque', ArrayDeque_init_$Create$, AbstractMutableList);
initMetadataForObject(EmptyList, 'EmptyList', VOID, VOID, [KtList, RandomAccess]);
initMetadataForObject(EmptyIterator, 'EmptyIterator');
initMetadataForInterface(MapWithDefault, 'MapWithDefault', VOID, VOID, [KtMap]);
initMetadataForObject(EmptyMap, 'EmptyMap', VOID, VOID, [KtMap]);
initMetadataForClass(IntIterator, 'IntIterator');
initMetadataForClass(ReversedListReadOnly$listIterator$1);
initMetadataForClass(ReversedListReadOnly, 'ReversedListReadOnly', VOID, AbstractList);
initMetadataForClass(SequenceScope, 'SequenceScope', VOID, VOID, VOID, [1]);
initMetadataForClass(SequenceBuilderIterator, 'SequenceBuilderIterator', SequenceBuilderIterator, SequenceScope, [SequenceScope, Continuation], [1]);
initMetadataForClass(TransformingSequence$iterator$1);
initMetadataForClass(TransformingSequence, 'TransformingSequence', VOID, VOID, [Sequence]);
initMetadataForClass(FilteringSequence$iterator$1);
initMetadataForClass(FilteringSequence, 'FilteringSequence', VOID, VOID, [Sequence]);
initMetadataForInterface(DropTakeSequence, 'DropTakeSequence', VOID, VOID, [Sequence]);
initMetadataForObject(EmptySequence, 'EmptySequence', VOID, VOID, [Sequence, DropTakeSequence]);
initMetadataForClass(GeneratorSequence$iterator$1);
initMetadataForClass(GeneratorSequence, 'GeneratorSequence', VOID, VOID, [Sequence]);
initMetadataForClass(TakeSequence$iterator$1);
initMetadataForClass(TakeSequence, 'TakeSequence', VOID, VOID, [Sequence, DropTakeSequence]);
initMetadataForObject(EmptySet, 'EmptySet', VOID, VOID, [KtSet]);
initMetadataForClass(RingBuffer$iterator$1, VOID, VOID, AbstractIterator);
initMetadataForClass(RingBuffer, 'RingBuffer', VOID, AbstractList, [AbstractList, RandomAccess]);
initMetadataForLambda(windowedIterator$slambda, CoroutineImpl, VOID, [1]);
initMetadataForClass(sam$kotlin_Comparator$0_0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForObject(Key, 'Key');
function releaseInterceptedContinuation(continuation) {
}
initMetadataForInterface(ContinuationInterceptor, 'ContinuationInterceptor');
initMetadataForObject(EmptyCoroutineContext, 'EmptyCoroutineContext');
initMetadataForClass(CoroutineSingletons, 'CoroutineSingletons', VOID, Enum);
initMetadataForClass(EnumEntriesList, 'EnumEntriesList', VOID, AbstractList, [KtList, AbstractList]);
initMetadataForClass(Random, 'Random');
initMetadataForObject(Default, 'Default', VOID, Random);
initMetadataForCompanion(Companion_8);
initMetadataForClass(XorWowRandom, 'XorWowRandom', VOID, Random);
initMetadataForCompanion(Companion_9);
initMetadataForClass(IntProgression, 'IntProgression');
function contains(value) {
  return compareTo(value, this.s7()) >= 0 && compareTo(value, this.xc()) < 0;
}
initMetadataForInterface(OpenEndRange, 'OpenEndRange');
initMetadataForClass(IntRange, 'IntRange', VOID, IntProgression, [IntProgression, OpenEndRange]);
initMetadataForClass(IntProgressionIterator, 'IntProgressionIterator', VOID, IntIterator);
initMetadataForCompanion(Companion_10);
initMetadataForClass(OpenEndFloatRange, 'OpenEndFloatRange', VOID, VOID, [OpenEndRange]);
initMetadataForClass(DelimitedRangesSequence$iterator$1);
initMetadataForClass(DelimitedRangesSequence, 'DelimitedRangesSequence', VOID, VOID, [Sequence]);
initMetadataForClass(UnsafeLazyImpl, 'UnsafeLazyImpl');
initMetadataForObject(UNINITIALIZED_VALUE, 'UNINITIALIZED_VALUE');
initMetadataForCompanion(Companion_11);
initMetadataForClass(Failure, 'Failure');
initMetadataForClass(NotImplementedError, 'NotImplementedError', NotImplementedError, Error_0);
initMetadataForClass(Triple, 'Triple');
initMetadataForClass(Pair, 'Pair');
initMetadataForCompanion(Companion_12);
initMetadataForClass(Board, 'Board');
initMetadataForClass(Move, 'Move');
initMetadataForCompanion(Companion_13);
initMetadataForClass(Card, 'Card');
initMetadataForClass(Suit, 'Suit', VOID, Enum);
initMetadataForObject(Deal, 'Deal');
initMetadataForCompanion(Companion_14);
initMetadataForClass(Game, 'Game');
initMetadataForClass(Heap, 'Heap');
initMetadataForCompanion(Companion_15);
initMetadataForClass(JavaRandom, 'JavaRandom');
initMetadataForCompanion(Companion_16);
initMetadataForClass(Rules, 'Rules', Rules);
initMetadataForClass(Level, 'Level', VOID, Enum);
initMetadataForObject(CasualPlayer, 'CasualPlayer');
initMetadataForClass(Node, 'Node');
initMetadataForObject(Solver, 'Solver');
initMetadataForCompanion(Companion_17);
initMetadataForClass(Stats, 'Stats', Stats);
initMetadataForClass(Result, 'Result');
initMetadataForCompanion(Companion_18);
initMetadataForClass(Sound, 'Sound', VOID, Enum);
initMetadataForClass(SoundGroup, 'SoundGroup', VOID, Enum);
initMetadataForObject(DealTune, 'DealTune');
initMetadataForClass(Screen, 'Screen');
initMetadataForClass(Layout, 'Layout');
initMetadataForClass(Rect, 'Rect');
initMetadataForObject(Colors, 'Colors');
function box$default(x, y, w, h, radius, color, bottom, $super) {
  bottom = bottom === VOID ? color : bottom;
  var tmp;
  if ($super === VOID) {
    this.cj(x, y, w, h, radius, color, bottom);
    tmp = Unit_instance;
  } else {
    tmp = $super.cj.call(this, x, y, w, h, radius, color, bottom);
  }
  return tmp;
}
function text$default(text, x, y, size, color, align, $super) {
  align = align === VOID ? Align_LEFT_getInstance() : align;
  var tmp;
  if ($super === VOID) {
    this.qk(text, x, y, size, color, align);
    tmp = Unit_instance;
  } else {
    tmp = $super.qk.call(this, text, x, y, size, color, align);
  }
  return tmp;
}
function still(key, x, y, w, h, draw) {
  return draw(x, y);
}
initMetadataForInterface(Painter, 'Painter');
initMetadataForClass(Align, 'Align', VOID, Enum);
initMetadataForClass(Piece, 'Piece');
initMetadataForCompanion(Companion_19);
initMetadataForClass(Art, 'Art');
initMetadataForClass(Tones, 'Tones');
initMetadataForObject(City, 'City');
initMetadataForObject(Jack, 'Jack');
initMetadataForClass(Wire, 'Wire');
initMetadataForObject(Queen, 'Queen');
initMetadataForObject(King, 'King');
initMetadataForCompanion(Companion_20);
initMetadataForClass(Tower, 'Tower');
initMetadataForClass(Shape$top$3$1);
initMetadataForClass(Shape, 'Shape');
initMetadataForClass(Shard, 'Shard');
initMetadataForCompanion(Companion_21);
initMetadataForClass(sam$kotlin_Comparator$0_1, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
initMetadataForClass(Shatter, 'Shatter');
initMetadataForClass(Button, 'Button', VOID, Enum);
initMetadataForClass(Held, 'Held');
initMetadataForClass(Wave, 'Wave');
initMetadataForCompanion(Companion_22);
initMetadataForClass(Table, 'Table');
initMetadataForClass(App, 'App', App);
initMetadataForClass(Background, 'Background');
initMetadataForClass(Speaker, 'Speaker', Speaker);
initMetadataForClass(WebPainter$shape$path$1);
initMetadataForClass(WebPainter, 'WebPainter', VOID, VOID, [Painter]);
//endregion
function CharSequence() {
}
function Comparable() {
}
function Number_0() {
}
function throwIrLinkageError(message) {
  throw new IrLinkageError(message);
}
function IrLinkageError(message) {
  Error_init_$Init$_0(message, this);
  captureStack(this, IrLinkageError);
}
function indexOf(_this__u8e3s4, element) {
  if (element == null) {
    var inductionVariable = 0;
    var last = _this__u8e3s4.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (_this__u8e3s4[index] == null) {
          return index;
        }
      }
       while (inductionVariable <= last);
  } else {
    var inductionVariable_0 = 0;
    var last_0 = _this__u8e3s4.length - 1 | 0;
    if (inductionVariable_0 <= last_0)
      do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (equals(element, _this__u8e3s4[index_0])) {
          return index_0;
        }
      }
       while (inductionVariable_0 <= last_0);
  }
  return -1;
}
function toCollection(_this__u8e3s4, destination) {
  var inductionVariable = 0;
  var last = _this__u8e3s4.length;
  while (inductionVariable < last) {
    var item = _this__u8e3s4[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    destination.g(item);
  }
  return destination;
}
function get_lastIndex(_this__u8e3s4) {
  return _this__u8e3s4.length - 1 | 0;
}
function joinToString(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  transform = transform === VOID ? null : transform;
  return joinTo(_this__u8e3s4, StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
}
function joinTo(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  transform = transform === VOID ? null : transform;
  buffer.h(prefix);
  var count = 0;
  var inductionVariable = 0;
  var last = _this__u8e3s4.length;
  $l$loop: while (inductionVariable < last) {
    var element = _this__u8e3s4[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    count = count + 1 | 0;
    if (count > 1) {
      buffer.h(separator);
    }
    if (limit < 0 || count <= limit) {
      appendElement(buffer, element, transform);
    } else
      break $l$loop;
  }
  if (limit >= 0 && count > limit) {
    buffer.h(truncated);
  }
  buffer.h(postfix);
  return buffer;
}
function filterNotNull(_this__u8e3s4) {
  return filterNotNullTo(_this__u8e3s4, ArrayList_init_$Create$());
}
function filterNotNullTo(_this__u8e3s4, destination) {
  var inductionVariable = 0;
  var last = _this__u8e3s4.length;
  while (inductionVariable < last) {
    var element = _this__u8e3s4[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    if (!(element == null)) {
      destination.g(element);
    }
  }
  return destination;
}
function getOrNull(_this__u8e3s4, index) {
  return (0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false) ? _this__u8e3s4[index] : null;
}
function joinToString_0(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  transform = transform === VOID ? null : transform;
  return joinTo_0(_this__u8e3s4, StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
}
function joinTo_0(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
  separator = separator === VOID ? ', ' : separator;
  prefix = prefix === VOID ? '' : prefix;
  postfix = postfix === VOID ? '' : postfix;
  limit = limit === VOID ? -1 : limit;
  truncated = truncated === VOID ? '...' : truncated;
  transform = transform === VOID ? null : transform;
  buffer.h(prefix);
  var count = 0;
  var _iterator__ex2g4s = _this__u8e3s4.i();
  $l$loop: while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    count = count + 1 | 0;
    if (count > 1) {
      buffer.h(separator);
    }
    if (limit < 0 || count <= limit) {
      appendElement(buffer, element, transform);
    } else
      break $l$loop;
  }
  if (limit >= 0 && count > limit) {
    buffer.h(truncated);
  }
  buffer.h(postfix);
  return buffer;
}
function plus(_this__u8e3s4, elements) {
  if (isInterface(elements, Collection)) {
    var result = ArrayList_init_$Create$_0(_this__u8e3s4.l() + elements.l() | 0);
    result.p(_this__u8e3s4);
    result.p(elements);
    return result;
  } else {
    var result_0 = ArrayList_init_$Create$_1(_this__u8e3s4);
    addAll(result_0, elements);
    return result_0;
  }
}
function reversed(_this__u8e3s4) {
  var tmp;
  if (isInterface(_this__u8e3s4, Collection)) {
    tmp = _this__u8e3s4.l() <= 1;
  } else {
    tmp = false;
  }
  if (tmp)
    return toList(_this__u8e3s4);
  var list = toMutableList(_this__u8e3s4);
  reverse(list);
  return list;
}
function toSet(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, Collection)) {
    var tmp;
    switch (_this__u8e3s4.l()) {
      case 0:
        tmp = emptySet();
        break;
      case 1:
        var tmp_0;
        if (isInterface(_this__u8e3s4, KtList)) {
          tmp_0 = _this__u8e3s4.q(0);
        } else {
          tmp_0 = _this__u8e3s4.i().k();
        }

        tmp = setOf(tmp_0);
        break;
      default:
        tmp = toCollection_0(_this__u8e3s4, LinkedHashSet_init_$Create$_1(mapCapacity(_this__u8e3s4.l())));
        break;
    }
    return tmp;
  }
  return optimizeReadOnlySet(toCollection_0(_this__u8e3s4, LinkedHashSet_init_$Create$()));
}
function toMutableSet(_this__u8e3s4) {
  var tmp;
  if (isInterface(_this__u8e3s4, Collection)) {
    tmp = LinkedHashSet_init_$Create$_0(_this__u8e3s4);
  } else {
    tmp = toCollection_0(_this__u8e3s4, LinkedHashSet_init_$Create$());
  }
  return tmp;
}
function firstOrNull(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, KtList)) {
    if (_this__u8e3s4.r())
      return null;
    else
      return _this__u8e3s4.q(0);
  } else {
    var iterator = _this__u8e3s4.i();
    if (!iterator.j())
      return null;
    return iterator.k();
  }
}
function toList(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, Collection)) {
    var tmp;
    switch (_this__u8e3s4.l()) {
      case 0:
        tmp = emptyList();
        break;
      case 1:
        var tmp_0;
        if (isInterface(_this__u8e3s4, KtList)) {
          tmp_0 = _this__u8e3s4.q(0);
        } else {
          tmp_0 = _this__u8e3s4.i().k();
        }

        tmp = listOf(tmp_0);
        break;
      default:
        tmp = toMutableList_0(_this__u8e3s4);
        break;
    }
    return tmp;
  }
  return optimizeReadOnlyList(toMutableList(_this__u8e3s4));
}
function toMutableList(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, Collection))
    return toMutableList_0(_this__u8e3s4);
  return toCollection_0(_this__u8e3s4, ArrayList_init_$Create$());
}
function toCollection_0(_this__u8e3s4, destination) {
  var _iterator__ex2g4s = _this__u8e3s4.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    destination.g(item);
  }
  return destination;
}
function toMutableList_0(_this__u8e3s4) {
  return ArrayList_init_$Create$_1(_this__u8e3s4);
}
function single(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, KtList))
    return single_0(_this__u8e3s4);
  else {
    var iterator = _this__u8e3s4.i();
    if (!iterator.j())
      throw NoSuchElementException_init_$Create$_0('Collection is empty.');
    var single = iterator.k();
    if (iterator.j())
      throw IllegalArgumentException_init_$Create$_0('Collection has more than one element.');
    return single;
  }
}
function single_0(_this__u8e3s4) {
  var tmp;
  switch (_this__u8e3s4.l()) {
    case 0:
      throw NoSuchElementException_init_$Create$_0('List is empty.');
    case 1:
      tmp = _this__u8e3s4.q(0);
      break;
    default:
      throw IllegalArgumentException_init_$Create$_0('List has more than one element.');
  }
  return tmp;
}
function zip(_this__u8e3s4, other) {
  // Inline function 'kotlin.collections.zip' call
  var first = _this__u8e3s4.i();
  var second = other.i();
  var tmp0 = collectionSizeOrDefault(_this__u8e3s4, 10);
  // Inline function 'kotlin.comparisons.minOf' call
  var b = collectionSizeOrDefault(other, 10);
  var tmp$ret$0 = Math.min(tmp0, b);
  var list = ArrayList_init_$Create$_0(tmp$ret$0);
  while (first.j() && second.j()) {
    var tmp0_0 = first.k();
    var t2 = second.k();
    var tmp$ret$1 = to(tmp0_0, t2);
    list.g(tmp$ret$1);
  }
  return list;
}
function last(_this__u8e3s4) {
  if (_this__u8e3s4.r())
    throw NoSuchElementException_init_$Create$_0('List is empty.');
  return _this__u8e3s4.q(get_lastIndex_0(_this__u8e3s4));
}
function first(_this__u8e3s4) {
  if (_this__u8e3s4.r())
    throw NoSuchElementException_init_$Create$_0('List is empty.');
  return _this__u8e3s4.q(0);
}
function lastOrNull(_this__u8e3s4) {
  return _this__u8e3s4.r() ? null : _this__u8e3s4.q(_this__u8e3s4.l() - 1 | 0);
}
function getOrNull_0(_this__u8e3s4, index) {
  return (0 <= index ? index < _this__u8e3s4.l() : false) ? _this__u8e3s4.q(index) : null;
}
function minOrNull(_this__u8e3s4) {
  var iterator = _this__u8e3s4.i();
  if (!iterator.j())
    return null;
  var min = iterator.k();
  while (iterator.j()) {
    var e = iterator.k();
    // Inline function 'kotlin.comparisons.minOf' call
    var a = min;
    min = Math.min(a, e);
  }
  return min;
}
function takeLast(_this__u8e3s4, n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = 'Requested element count ' + n + ' is less than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  if (n === 0)
    return emptyList();
  var size = _this__u8e3s4.l();
  if (n >= size)
    return toList(_this__u8e3s4);
  if (n === 1)
    return listOf(last(_this__u8e3s4));
  var list = ArrayList_init_$Create$_0(n);
  if (isInterface(_this__u8e3s4, RandomAccess)) {
    var inductionVariable = size - n | 0;
    if (inductionVariable < size)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        list.g(_this__u8e3s4.q(index));
      }
       while (inductionVariable < size);
  } else {
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s = _this__u8e3s4.s(size - n | 0);
    while (_iterator__ex2g4s.j()) {
      var item = _iterator__ex2g4s.k();
      list.g(item);
    }
  }
  return list;
}
function average(_this__u8e3s4) {
  var sum = 0.0;
  var count = 0;
  var _iterator__ex2g4s = _this__u8e3s4.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    sum = sum + element;
    count = count + 1 | 0;
    checkCountOverflow(count);
  }
  return count === 0 ? NaN : sum / count;
}
function chunked(_this__u8e3s4, size) {
  return windowed(_this__u8e3s4, size, size, true);
}
function dropLast(_this__u8e3s4, n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = 'Requested element count ' + n + ' is less than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return take(_this__u8e3s4, coerceAtLeast_0(_this__u8e3s4.l() - n | 0, 0));
}
function average_0(_this__u8e3s4) {
  var sum = 0.0;
  var count = 0;
  var _iterator__ex2g4s = _this__u8e3s4.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    sum = sum + element;
    count = count + 1 | 0;
    checkCountOverflow(count);
  }
  return count === 0 ? NaN : sum / count;
}
function zipWithNext(_this__u8e3s4) {
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.zipWithNext' call
    var iterator = _this__u8e3s4.i();
    if (!iterator.j()) {
      tmp$ret$0 = emptyList();
      break $l$block;
    }
    // Inline function 'kotlin.collections.mutableListOf' call
    var result = ArrayList_init_$Create$();
    var current = iterator.k();
    while (iterator.j()) {
      var next = iterator.k();
      var a = current;
      var tmp$ret$2 = to(a, next);
      result.g(tmp$ret$2);
      current = next;
    }
    tmp$ret$0 = result;
  }
  return tmp$ret$0;
}
function distinct(_this__u8e3s4) {
  return toList(toMutableSet(_this__u8e3s4));
}
function windowed(_this__u8e3s4, size, step, partialWindows) {
  step = step === VOID ? 1 : step;
  partialWindows = partialWindows === VOID ? false : partialWindows;
  checkWindowSizeStep(size, step);
  var tmp;
  if (isInterface(_this__u8e3s4, RandomAccess)) {
    tmp = isInterface(_this__u8e3s4, KtList);
  } else {
    tmp = false;
  }
  if (tmp) {
    var thisSize = _this__u8e3s4.l();
    var resultCapacity = (thisSize / step | 0) + ((thisSize % step | 0) === 0 ? 0 : 1) | 0;
    var result = ArrayList_init_$Create$_0(resultCapacity);
    var index = 0;
    $l$loop: while (0 <= index ? index < thisSize : false) {
      var windowSize = coerceAtMost(size, thisSize - index | 0);
      if (windowSize < size && !partialWindows)
        break $l$loop;
      // Inline function 'kotlin.collections.List' call
      // Inline function 'kotlin.collections.MutableList' call
      var list = ArrayList_init_$Create$_0(windowSize);
      // Inline function 'kotlin.repeat' call
      var inductionVariable = 0;
      if (inductionVariable < windowSize)
        do {
          var index_0 = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var tmp$ret$0 = _this__u8e3s4.q(index_0 + index | 0);
          list.g(tmp$ret$0);
        }
         while (inductionVariable < windowSize);
      result.g(list);
      index = index + step | 0;
    }
    return result;
  }
  var result_0 = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  // Inline function 'kotlin.collections.iterator' call
  var _iterator__ex2g4s = windowedIterator(_this__u8e3s4.i(), size, step, partialWindows, false);
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    result_0.g(element);
  }
  return result_0;
}
function take(_this__u8e3s4, n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = 'Requested element count ' + n + ' is less than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  if (n === 0)
    return emptyList();
  if (isInterface(_this__u8e3s4, Collection)) {
    if (n >= _this__u8e3s4.l())
      return toList(_this__u8e3s4);
    if (n === 1)
      return listOf(first_0(_this__u8e3s4));
  }
  var count = 0;
  var list = ArrayList_init_$Create$_0(n);
  var _iterator__ex2g4s = _this__u8e3s4.i();
  $l$loop: while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    list.g(item);
    count = count + 1 | 0;
    if (count === n)
      break $l$loop;
  }
  return optimizeReadOnlyList(list);
}
function sortedWith(_this__u8e3s4, comparator) {
  if (isInterface(_this__u8e3s4, Collection)) {
    if (_this__u8e3s4.l() <= 1)
      return toList(_this__u8e3s4);
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp = copyToArray(_this__u8e3s4);
    // Inline function 'kotlin.apply' call
    var this_0 = isArray(tmp) ? tmp : THROW_CCE();
    sortWith(this_0, comparator);
    return asList(this_0);
  }
  // Inline function 'kotlin.apply' call
  var this_1 = toMutableList(_this__u8e3s4);
  sortWith_0(this_1, comparator);
  return this_1;
}
function first_0(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, KtList))
    return first(_this__u8e3s4);
  else {
    var iterator = _this__u8e3s4.i();
    if (!iterator.j())
      throw NoSuchElementException_init_$Create$_0('Collection is empty.');
    return iterator.k();
  }
}
function asSequence(_this__u8e3s4) {
  // Inline function 'kotlin.sequences.Sequence' call
  return new asSequence$$inlined$Sequence$1(_this__u8e3s4);
}
function asSequence$$inlined$Sequence$1($this_asSequence) {
  this.t_1 = $this_asSequence;
}
protoOf(asSequence$$inlined$Sequence$1).i = function () {
  return this.t_1.i();
};
function until(_this__u8e3s4, to) {
  if (to <= -2147483648)
    return Companion_getInstance_9().u_1;
  return numberRangeToNumber(_this__u8e3s4, to - 1 | 0);
}
function downTo(_this__u8e3s4, to) {
  return Companion_instance_10.v(_this__u8e3s4, to, -1);
}
function coerceAtLeast(_this__u8e3s4, minimumValue) {
  return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
}
function coerceAtLeast_0(_this__u8e3s4, minimumValue) {
  return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
}
function coerceAtMost(_this__u8e3s4, maximumValue) {
  return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
}
function coerceIn(_this__u8e3s4, minimumValue, maximumValue) {
  if (minimumValue > maximumValue)
    throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
  if (_this__u8e3s4 < minimumValue)
    return minimumValue;
  if (_this__u8e3s4 > maximumValue)
    return maximumValue;
  return _this__u8e3s4;
}
function coerceIn_0(_this__u8e3s4, minimumValue, maximumValue) {
  if (minimumValue > maximumValue)
    throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
  if (_this__u8e3s4 < minimumValue)
    return minimumValue;
  if (_this__u8e3s4 > maximumValue)
    return maximumValue;
  return _this__u8e3s4;
}
function coerceIn_1(_this__u8e3s4, minimumValue, maximumValue) {
  if (minimumValue > maximumValue)
    throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
  if (_this__u8e3s4 < minimumValue)
    return minimumValue;
  if (_this__u8e3s4 > maximumValue)
    return maximumValue;
  return _this__u8e3s4;
}
function coerceAtMost_0(_this__u8e3s4, maximumValue) {
  return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
}
function asIterable(_this__u8e3s4) {
  // Inline function 'kotlin.collections.Iterable' call
  return new asIterable$$inlined$Iterable$1(_this__u8e3s4);
}
function toList_0(_this__u8e3s4) {
  var it = _this__u8e3s4.i();
  if (!it.j())
    return emptyList();
  var element = it.k();
  if (!it.j())
    return listOf(element);
  var dst = ArrayList_init_$Create$();
  dst.g(element);
  while (it.j()) {
    dst.g(it.k());
  }
  return dst;
}
function mapNotNull(_this__u8e3s4, transform) {
  return filterNotNull_0(new TransformingSequence(_this__u8e3s4, transform));
}
function filterNotNull_0(_this__u8e3s4) {
  var tmp = filterNot(_this__u8e3s4, filterNotNull$lambda);
  return isInterface(tmp, Sequence) ? tmp : THROW_CCE();
}
function filterNot(_this__u8e3s4, predicate) {
  return new FilteringSequence(_this__u8e3s4, false, predicate);
}
function take_0(_this__u8e3s4, n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = 'Requested element count ' + n + ' is less than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  var tmp;
  if (n === 0) {
    tmp = emptySequence();
  } else {
    if (isInterface(_this__u8e3s4, DropTakeSequence)) {
      tmp = _this__u8e3s4.w(n);
    } else {
      tmp = new TakeSequence(_this__u8e3s4, n);
    }
  }
  return tmp;
}
function map(_this__u8e3s4, transform) {
  return new TransformingSequence(_this__u8e3s4, transform);
}
function asIterable$$inlined$Iterable$1($this_asIterable) {
  this.x_1 = $this_asIterable;
}
protoOf(asIterable$$inlined$Iterable$1).i = function () {
  return this.x_1.i();
};
function filterNotNull$lambda(it) {
  return it == null;
}
function minus(_this__u8e3s4, element) {
  var result = LinkedHashSet_init_$Create$_1(mapCapacity(_this__u8e3s4.l()));
  var removed = false;
  // Inline function 'kotlin.collections.filterTo' call
  var _iterator__ex2g4s = _this__u8e3s4.i();
  while (_iterator__ex2g4s.j()) {
    var element_0 = _iterator__ex2g4s.k();
    var tmp;
    if (!removed && equals(element_0, element)) {
      removed = true;
      tmp = false;
    } else {
      tmp = true;
    }
    if (tmp) {
      result.g(element_0);
    }
  }
  return result;
}
function plus_0(_this__u8e3s4, element) {
  var result = LinkedHashSet_init_$Create$_1(mapCapacity(_this__u8e3s4.l() + 1 | 0));
  result.p(_this__u8e3s4);
  result.g(element);
  return result;
}
function _Char___init__impl__6a9atx(value) {
  return value;
}
function _get_value__a43j40($this) {
  return $this;
}
function Char__compareTo_impl_ypi4mb($this, other) {
  return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
}
function Char__minus_impl_a2frrh($this, other) {
  return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
}
function Char__toInt_impl_vasixd($this) {
  return _get_value__a43j40($this);
}
function toString($this) {
  // Inline function 'kotlin.js.unsafeCast' call
  return String.fromCharCode(_get_value__a43j40($this));
}
function Char() {
}
function KtList() {
}
function Collection() {
}
function Entry() {
}
function KtMap() {
}
function KtSet() {
}
function MutableIterable() {
}
function Companion() {
}
var Companion_instance;
function Companion_getInstance() {
  return Companion_instance;
}
function Enum(name, ordinal) {
  this.h1_1 = name;
  this.i1_1 = ordinal;
}
protoOf(Enum).j1 = function (other) {
  return compareTo(this.i1_1, other.i1_1);
};
protoOf(Enum).d = function (other) {
  return this.j1(other instanceof Enum ? other : THROW_CCE());
};
protoOf(Enum).equals = function (other) {
  return this === other;
};
protoOf(Enum).hashCode = function () {
  return identityHashCode(this);
};
protoOf(Enum).toString = function () {
  return this.h1_1;
};
function toString_0(_this__u8e3s4) {
  var tmp1_elvis_lhs = _this__u8e3s4 == null ? null : toString_1(_this__u8e3s4);
  return tmp1_elvis_lhs == null ? 'null' : tmp1_elvis_lhs;
}
function Companion_0() {
  Companion_instance_0 = this;
  this.k1_1 = new Long(0, -2147483648);
  this.l1_1 = new Long(-1, 2147483647);
  this.m1_1 = 8;
  this.n1_1 = 64;
}
var Companion_instance_0;
function Companion_getInstance_0() {
  if (Companion_instance_0 == null)
    new Companion_0();
  return Companion_instance_0;
}
function Long(low, high) {
  Companion_getInstance_0();
  Number_0.call(this);
  this.o1_1 = low;
  this.p1_1 = high;
}
protoOf(Long).q1 = function (other) {
  return compare(this, other);
};
protoOf(Long).d = function (other) {
  return this.q1(other instanceof Long ? other : THROW_CCE());
};
protoOf(Long).toString = function () {
  return toStringImpl(this, 10);
};
protoOf(Long).equals = function (other) {
  var tmp;
  if (other instanceof Long) {
    tmp = equalsLong(this, other);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(Long).hashCode = function () {
  return hashCode(this);
};
protoOf(Long).valueOf = function () {
  return toNumber(this);
};
function abs(_this__u8e3s4) {
  var tmp;
  // Inline function 'kotlin.js.internal.isNegative' call
  if (_this__u8e3s4 < 0) {
    // Inline function 'kotlin.js.internal.unaryMinus' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = -_this__u8e3s4;
  } else {
    tmp = _this__u8e3s4;
  }
  return tmp;
}
function implement(interfaces) {
  var maxSize = 1;
  var masks = [];
  var inductionVariable = 0;
  var last = interfaces.length;
  while (inductionVariable < last) {
    var i = interfaces[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    var currentSize = maxSize;
    var tmp0_elvis_lhs = i.prototype.$imask$;
    var imask = tmp0_elvis_lhs == null ? i.$imask$ : tmp0_elvis_lhs;
    if (!(imask == null)) {
      masks.push(imask);
      currentSize = imask.length;
    }
    var iid = i.$metadata$.iid;
    var tmp;
    if (iid == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = bitMaskWith(iid);
    }
    var iidImask = tmp;
    if (!(iidImask == null)) {
      masks.push(iidImask);
      currentSize = Math.max(currentSize, iidImask.length);
    }
    if (currentSize > maxSize) {
      maxSize = currentSize;
    }
  }
  return compositeBitMask(maxSize, masks);
}
function bitMaskWith(activeBit) {
  var numberIndex = activeBit >> 5;
  var intArray = new Int32Array(numberIndex + 1 | 0);
  var positionInNumber = activeBit & 31;
  var numberWithSettledBit = 1 << positionInNumber;
  intArray[numberIndex] = intArray[numberIndex] | numberWithSettledBit;
  return intArray;
}
function compositeBitMask(capacity, masks) {
  var tmp = 0;
  var tmp_0 = new Int32Array(capacity);
  while (tmp < capacity) {
    var tmp_1 = tmp;
    var result = 0;
    var inductionVariable = 0;
    var last = masks.length;
    while (inductionVariable < last) {
      var mask = masks[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      if (tmp_1 < mask.length) {
        result = result | mask[tmp_1];
      }
    }
    tmp_0[tmp_1] = result;
    tmp = tmp + 1 | 0;
  }
  return tmp_0;
}
function isBitSet(_this__u8e3s4, possibleActiveBit) {
  var numberIndex = possibleActiveBit >> 5;
  if (numberIndex > _this__u8e3s4.length)
    return false;
  var positionInNumber = possibleActiveBit & 31;
  var numberWithSettledBit = 1 << positionInNumber;
  return !((_this__u8e3s4[numberIndex] & numberWithSettledBit) === 0);
}
function FunctionAdapter() {
}
function get_buf() {
  _init_properties_bitUtils_kt__nfcg4k();
  return buf;
}
var buf;
function get_bufFloat64() {
  _init_properties_bitUtils_kt__nfcg4k();
  return bufFloat64;
}
var bufFloat64;
var bufFloat32;
function get_bufInt32() {
  _init_properties_bitUtils_kt__nfcg4k();
  return bufInt32;
}
var bufInt32;
function get_lowIndex() {
  _init_properties_bitUtils_kt__nfcg4k();
  return lowIndex;
}
var lowIndex;
function get_highIndex() {
  _init_properties_bitUtils_kt__nfcg4k();
  return highIndex;
}
var highIndex;
function doubleFromBits(value) {
  _init_properties_bitUtils_kt__nfcg4k();
  get_bufInt32()[get_lowIndex()] = value.o1_1;
  get_bufInt32()[get_highIndex()] = value.p1_1;
  return get_bufFloat64()[0];
}
function doubleToRawBits(value) {
  _init_properties_bitUtils_kt__nfcg4k();
  get_bufFloat64()[0] = value;
  return new Long(get_bufInt32()[get_lowIndex()], get_bufInt32()[get_highIndex()]);
}
function getNumberHashCode(obj) {
  _init_properties_bitUtils_kt__nfcg4k();
  // Inline function 'kotlin.js.jsBitwiseOr' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  if ((obj | 0) === obj) {
    return numberToInt(obj);
  }
  get_bufFloat64()[0] = obj;
  return imul_0(get_bufInt32()[get_highIndex()], 31) + get_bufInt32()[get_lowIndex()] | 0;
}
var properties_initialized_bitUtils_kt_i2bo3e;
function _init_properties_bitUtils_kt__nfcg4k() {
  if (!properties_initialized_bitUtils_kt_i2bo3e) {
    properties_initialized_bitUtils_kt_i2bo3e = true;
    buf = new ArrayBuffer(8);
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    bufFloat64 = new Float64Array(get_buf());
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    bufFloat32 = new Float32Array(get_buf());
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    bufInt32 = new Int32Array(get_buf());
    // Inline function 'kotlin.run' call
    get_bufFloat64()[0] = -1.0;
    lowIndex = !(get_bufInt32()[0] === 0) ? 1 : 0;
    highIndex = 1 - get_lowIndex() | 0;
  }
}
function get_ZERO() {
  _init_properties_boxedLong_kt__v24qrw();
  return ZERO;
}
var ZERO;
function get_ONE() {
  _init_properties_boxedLong_kt__v24qrw();
  return ONE;
}
var ONE;
function get_NEG_ONE() {
  _init_properties_boxedLong_kt__v24qrw();
  return NEG_ONE;
}
var NEG_ONE;
function get_MAX_VALUE() {
  _init_properties_boxedLong_kt__v24qrw();
  return MAX_VALUE;
}
var MAX_VALUE;
function get_MIN_VALUE() {
  _init_properties_boxedLong_kt__v24qrw();
  return MIN_VALUE;
}
var MIN_VALUE;
function get_TWO_PWR_24_() {
  _init_properties_boxedLong_kt__v24qrw();
  return TWO_PWR_24_;
}
var TWO_PWR_24_;
function compare(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  if (equalsLong(_this__u8e3s4, other)) {
    return 0;
  }
  var thisNeg = isNegative(_this__u8e3s4);
  var otherNeg = isNegative(other);
  return thisNeg && !otherNeg ? -1 : !thisNeg && otherNeg ? 1 : isNegative(subtract(_this__u8e3s4, other)) ? -1 : 1;
}
function add(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  var a48 = _this__u8e3s4.p1_1 >>> 16 | 0;
  var a32 = _this__u8e3s4.p1_1 & 65535;
  var a16 = _this__u8e3s4.o1_1 >>> 16 | 0;
  var a00 = _this__u8e3s4.o1_1 & 65535;
  var b48 = other.p1_1 >>> 16 | 0;
  var b32 = other.p1_1 & 65535;
  var b16 = other.o1_1 >>> 16 | 0;
  var b00 = other.o1_1 & 65535;
  var c48 = 0;
  var c32 = 0;
  var c16 = 0;
  var c00 = 0;
  c00 = c00 + (a00 + b00 | 0) | 0;
  c16 = c16 + (c00 >>> 16 | 0) | 0;
  c00 = c00 & 65535;
  c16 = c16 + (a16 + b16 | 0) | 0;
  c32 = c32 + (c16 >>> 16 | 0) | 0;
  c16 = c16 & 65535;
  c32 = c32 + (a32 + b32 | 0) | 0;
  c48 = c48 + (c32 >>> 16 | 0) | 0;
  c32 = c32 & 65535;
  c48 = c48 + (a48 + b48 | 0) | 0;
  c48 = c48 & 65535;
  return new Long(c16 << 16 | c00, c48 << 16 | c32);
}
function subtract(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return add(_this__u8e3s4, negate(other));
}
function multiply(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  if (isZero(_this__u8e3s4)) {
    return get_ZERO();
  } else if (isZero(other)) {
    return get_ZERO();
  }
  if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
    return isOdd(other) ? get_MIN_VALUE() : get_ZERO();
  } else if (equalsLong(other, get_MIN_VALUE())) {
    return isOdd(_this__u8e3s4) ? get_MIN_VALUE() : get_ZERO();
  }
  if (isNegative(_this__u8e3s4)) {
    var tmp;
    if (isNegative(other)) {
      tmp = multiply(negate(_this__u8e3s4), negate(other));
    } else {
      tmp = negate(multiply(negate(_this__u8e3s4), other));
    }
    return tmp;
  } else if (isNegative(other)) {
    return negate(multiply(_this__u8e3s4, negate(other)));
  }
  if (lessThan(_this__u8e3s4, get_TWO_PWR_24_()) && lessThan(other, get_TWO_PWR_24_())) {
    return fromNumber(toNumber(_this__u8e3s4) * toNumber(other));
  }
  var a48 = _this__u8e3s4.p1_1 >>> 16 | 0;
  var a32 = _this__u8e3s4.p1_1 & 65535;
  var a16 = _this__u8e3s4.o1_1 >>> 16 | 0;
  var a00 = _this__u8e3s4.o1_1 & 65535;
  var b48 = other.p1_1 >>> 16 | 0;
  var b32 = other.p1_1 & 65535;
  var b16 = other.o1_1 >>> 16 | 0;
  var b00 = other.o1_1 & 65535;
  var c48 = 0;
  var c32 = 0;
  var c16 = 0;
  var c00 = 0;
  c00 = c00 + imul_0(a00, b00) | 0;
  c16 = c16 + (c00 >>> 16 | 0) | 0;
  c00 = c00 & 65535;
  c16 = c16 + imul_0(a16, b00) | 0;
  c32 = c32 + (c16 >>> 16 | 0) | 0;
  c16 = c16 & 65535;
  c16 = c16 + imul_0(a00, b16) | 0;
  c32 = c32 + (c16 >>> 16 | 0) | 0;
  c16 = c16 & 65535;
  c32 = c32 + imul_0(a32, b00) | 0;
  c48 = c48 + (c32 >>> 16 | 0) | 0;
  c32 = c32 & 65535;
  c32 = c32 + imul_0(a16, b16) | 0;
  c48 = c48 + (c32 >>> 16 | 0) | 0;
  c32 = c32 & 65535;
  c32 = c32 + imul_0(a00, b32) | 0;
  c48 = c48 + (c32 >>> 16 | 0) | 0;
  c32 = c32 & 65535;
  c48 = c48 + (((imul_0(a48, b00) + imul_0(a32, b16) | 0) + imul_0(a16, b32) | 0) + imul_0(a00, b48) | 0) | 0;
  c48 = c48 & 65535;
  return new Long(c16 << 16 | c00, c48 << 16 | c32);
}
function divide(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  if (isZero(other)) {
    throw Exception_init_$Create$_0('division by zero');
  } else if (isZero(_this__u8e3s4)) {
    return get_ZERO();
  }
  if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
    if (equalsLong(other, get_ONE()) || equalsLong(other, get_NEG_ONE())) {
      return get_MIN_VALUE();
    } else if (equalsLong(other, get_MIN_VALUE())) {
      return get_ONE();
    } else {
      var halfThis = shiftRight(_this__u8e3s4, 1);
      var approx = shiftLeft(divide(halfThis, other), 1);
      if (equalsLong(approx, get_ZERO())) {
        return isNegative(other) ? get_ONE() : get_NEG_ONE();
      } else {
        var rem = subtract(_this__u8e3s4, multiply(other, approx));
        return add(approx, divide(rem, other));
      }
    }
  } else if (equalsLong(other, get_MIN_VALUE())) {
    return get_ZERO();
  }
  if (isNegative(_this__u8e3s4)) {
    var tmp;
    if (isNegative(other)) {
      tmp = divide(negate(_this__u8e3s4), negate(other));
    } else {
      tmp = negate(divide(negate(_this__u8e3s4), other));
    }
    return tmp;
  } else if (isNegative(other)) {
    return negate(divide(_this__u8e3s4, negate(other)));
  }
  var res = get_ZERO();
  var rem_0 = _this__u8e3s4;
  while (greaterThanOrEqual(rem_0, other)) {
    var approxDouble = toNumber(rem_0) / toNumber(other);
    var approx2 = Math.max(1.0, Math.floor(approxDouble));
    var log2 = Math.ceil(Math.log(approx2) / Math.LN2);
    var delta = log2 <= 48 ? 1.0 : Math.pow(2.0, log2 - 48);
    var approxRes = fromNumber(approx2);
    var approxRem = multiply(approxRes, other);
    while (isNegative(approxRem) || greaterThan(approxRem, rem_0)) {
      approx2 = approx2 - delta;
      approxRes = fromNumber(approx2);
      approxRem = multiply(approxRes, other);
    }
    if (isZero(approxRes)) {
      approxRes = get_ONE();
    }
    res = add(res, approxRes);
    rem_0 = subtract(rem_0, approxRem);
  }
  return res;
}
function modulo(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return subtract(_this__u8e3s4, multiply(divide(_this__u8e3s4, other), other));
}
function shiftLeft(_this__u8e3s4, numBits) {
  _init_properties_boxedLong_kt__v24qrw();
  var numBits_0 = numBits & 63;
  if (numBits_0 === 0) {
    return _this__u8e3s4;
  } else {
    if (numBits_0 < 32) {
      return new Long(_this__u8e3s4.o1_1 << numBits_0, _this__u8e3s4.p1_1 << numBits_0 | (_this__u8e3s4.o1_1 >>> (32 - numBits_0 | 0) | 0));
    } else {
      return new Long(0, _this__u8e3s4.o1_1 << (numBits_0 - 32 | 0));
    }
  }
}
function shiftRight(_this__u8e3s4, numBits) {
  _init_properties_boxedLong_kt__v24qrw();
  var numBits_0 = numBits & 63;
  if (numBits_0 === 0) {
    return _this__u8e3s4;
  } else {
    if (numBits_0 < 32) {
      return new Long(_this__u8e3s4.o1_1 >>> numBits_0 | 0 | _this__u8e3s4.p1_1 << (32 - numBits_0 | 0), _this__u8e3s4.p1_1 >> numBits_0);
    } else {
      return new Long(_this__u8e3s4.p1_1 >> (numBits_0 - 32 | 0), _this__u8e3s4.p1_1 >= 0 ? 0 : -1);
    }
  }
}
function shiftRightUnsigned(_this__u8e3s4, numBits) {
  _init_properties_boxedLong_kt__v24qrw();
  var numBits_0 = numBits & 63;
  if (numBits_0 === 0) {
    return _this__u8e3s4;
  } else {
    if (numBits_0 < 32) {
      return new Long(_this__u8e3s4.o1_1 >>> numBits_0 | 0 | _this__u8e3s4.p1_1 << (32 - numBits_0 | 0), _this__u8e3s4.p1_1 >>> numBits_0 | 0);
    } else {
      var tmp;
      if (numBits_0 === 32) {
        tmp = new Long(_this__u8e3s4.p1_1, 0);
      } else {
        tmp = new Long(_this__u8e3s4.p1_1 >>> (numBits_0 - 32 | 0) | 0, 0);
      }
      return tmp;
    }
  }
}
function bitwiseAnd(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return new Long(_this__u8e3s4.o1_1 & other.o1_1, _this__u8e3s4.p1_1 & other.p1_1);
}
function bitwiseOr(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return new Long(_this__u8e3s4.o1_1 | other.o1_1, _this__u8e3s4.p1_1 | other.p1_1);
}
function bitwiseXor(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return new Long(_this__u8e3s4.o1_1 ^ other.o1_1, _this__u8e3s4.p1_1 ^ other.p1_1);
}
function invert(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return new Long(~_this__u8e3s4.o1_1, ~_this__u8e3s4.p1_1);
}
function convertToInt(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.o1_1;
}
function toNumber(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.p1_1 * 4.294967296E9 + getLowBitsUnsigned(_this__u8e3s4);
}
function toStringImpl(_this__u8e3s4, radix) {
  _init_properties_boxedLong_kt__v24qrw();
  if (isZero(_this__u8e3s4)) {
    return '0';
  }
  if (isNegative(_this__u8e3s4)) {
    if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
      var radixLong = fromInt(radix);
      var div = divide(_this__u8e3s4, radixLong);
      var rem = convertToInt(subtract(multiply(div, radixLong), _this__u8e3s4));
      var tmp = toStringImpl(div, radix);
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      return tmp + rem.toString(radix);
    } else {
      return '-' + toStringImpl(negate(_this__u8e3s4), radix);
    }
  }
  var digitsPerTime = radix === 2 ? 31 : radix <= 10 ? 9 : radix <= 21 ? 7 : radix <= 35 ? 6 : 5;
  var radixToPower = fromNumber(Math.pow(radix, digitsPerTime));
  var rem_0 = _this__u8e3s4;
  var result = '';
  while (true) {
    var remDiv = divide(rem_0, radixToPower);
    var intval = convertToInt(subtract(rem_0, multiply(remDiv, radixToPower)));
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var digits = intval.toString(radix);
    rem_0 = remDiv;
    if (isZero(rem_0)) {
      return digits + result;
    } else {
      while (digits.length < digitsPerTime) {
        digits = '0' + digits;
      }
      result = digits + result;
    }
  }
}
function equalsLong(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.p1_1 === other.p1_1 && _this__u8e3s4.o1_1 === other.o1_1;
}
function hashCode(l) {
  _init_properties_boxedLong_kt__v24qrw();
  return l.o1_1 ^ l.p1_1;
}
function fromInt(value) {
  _init_properties_boxedLong_kt__v24qrw();
  return new Long(value, value < 0 ? -1 : 0);
}
function isNegative(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.p1_1 < 0;
}
function isZero(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.p1_1 === 0 && _this__u8e3s4.o1_1 === 0;
}
function isOdd(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return (_this__u8e3s4.o1_1 & 1) === 1;
}
function negate(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return add(invert(_this__u8e3s4), new Long(1, 0));
}
function lessThan(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return compare(_this__u8e3s4, other) < 0;
}
function fromNumber(value) {
  _init_properties_boxedLong_kt__v24qrw();
  if (isNaN_0(value)) {
    return get_ZERO();
  } else if (value <= -9.223372036854776E18) {
    return get_MIN_VALUE();
  } else if (value + 1 >= 9.223372036854776E18) {
    return get_MAX_VALUE();
  } else if (value < 0) {
    return negate(fromNumber(-value));
  } else {
    var twoPwr32 = 4.294967296E9;
    // Inline function 'kotlin.js.jsBitwiseOr' call
    var tmp = value % twoPwr32 | 0;
    // Inline function 'kotlin.js.jsBitwiseOr' call
    var tmp$ret$1 = value / twoPwr32 | 0;
    return new Long(tmp, tmp$ret$1);
  }
}
function greaterThan(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return compare(_this__u8e3s4, other) > 0;
}
function greaterThanOrEqual(_this__u8e3s4, other) {
  _init_properties_boxedLong_kt__v24qrw();
  return compare(_this__u8e3s4, other) >= 0;
}
function getLowBitsUnsigned(_this__u8e3s4) {
  _init_properties_boxedLong_kt__v24qrw();
  return _this__u8e3s4.o1_1 >= 0 ? _this__u8e3s4.o1_1 : 4.294967296E9 + _this__u8e3s4.o1_1;
}
function numberToLong(a) {
  _init_properties_boxedLong_kt__v24qrw();
  var tmp;
  if (a instanceof Long) {
    tmp = a;
  } else {
    tmp = fromNumber(a);
  }
  return tmp;
}
var properties_initialized_boxedLong_kt_lfwt2;
function _init_properties_boxedLong_kt__v24qrw() {
  if (!properties_initialized_boxedLong_kt_lfwt2) {
    properties_initialized_boxedLong_kt_lfwt2 = true;
    ZERO = fromInt(0);
    ONE = fromInt(1);
    NEG_ONE = fromInt(-1);
    MAX_VALUE = new Long(-1, 2147483647);
    MIN_VALUE = new Long(0, -2147483648);
    TWO_PWR_24_ = fromInt(16777216);
  }
}
function charSequenceGet(a, index) {
  var tmp;
  if (isString(a)) {
    tmp = charCodeAt(a, index);
  } else {
    tmp = a.b(index);
  }
  return tmp;
}
function isString(a) {
  return typeof a === 'string';
}
function charCodeAt(_this__u8e3s4, index) {
  // Inline function 'kotlin.js.asDynamic' call
  return _this__u8e3s4.charCodeAt(index);
}
function charSequenceLength(a) {
  var tmp;
  if (isString(a)) {
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    tmp = a.length;
  } else {
    tmp = a.a();
  }
  return tmp;
}
function charSequenceSubSequence(a, startIndex, endIndex) {
  var tmp;
  if (isString(a)) {
    tmp = substring(a, startIndex, endIndex);
  } else {
    tmp = a.c(startIndex, endIndex);
  }
  return tmp;
}
function arrayToString(array) {
  return joinToString(array, ', ', '[', ']', VOID, VOID, arrayToString$lambda);
}
function arrayToString$lambda(it) {
  return toString_1(it);
}
function compareTo(a, b) {
  var tmp;
  switch (typeof a) {
    case 'number':
      var tmp_0;
      if (typeof b === 'number') {
        tmp_0 = doubleCompareTo(a, b);
      } else {
        if (b instanceof Long) {
          tmp_0 = doubleCompareTo(a, toNumber(b));
        } else {
          tmp_0 = primitiveCompareTo(a, b);
        }
      }

      tmp = tmp_0;
      break;
    case 'string':
    case 'boolean':
    case 'bigint':
      tmp = primitiveCompareTo(a, b);
      break;
    default:
      tmp = compareToDoNotIntrinsicify(a, b);
      break;
  }
  return tmp;
}
function doubleCompareTo(a, b) {
  var tmp;
  if (a < b) {
    tmp = -1;
  } else if (a > b) {
    tmp = 1;
  } else if (a === b) {
    var tmp_0;
    if (a !== 0) {
      tmp_0 = 0;
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      var ia = 1 / a;
      var tmp_1;
      // Inline function 'kotlin.js.asDynamic' call
      if (ia === 1 / b) {
        tmp_1 = 0;
      } else {
        if (ia < 0) {
          tmp_1 = -1;
        } else {
          tmp_1 = 1;
        }
      }
      tmp_0 = tmp_1;
    }
    tmp = tmp_0;
  } else if (a !== a) {
    tmp = b !== b ? 0 : 1;
  } else {
    tmp = -1;
  }
  return tmp;
}
function primitiveCompareTo(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}
function compareToDoNotIntrinsicify(a, b) {
  return a.d(b);
}
function identityHashCode(obj) {
  return getObjectHashCode(obj);
}
function getObjectHashCode(obj) {
  // Inline function 'kotlin.js.jsIn' call
  if (!('kotlinHashCodeValue$' in obj)) {
    var hash = calculateRandomHash();
    var descriptor = new Object();
    descriptor.value = hash;
    descriptor.enumerable = false;
    Object.defineProperty(obj, 'kotlinHashCodeValue$', descriptor);
  }
  // Inline function 'kotlin.js.unsafeCast' call
  return obj['kotlinHashCodeValue$'];
}
function calculateRandomHash() {
  // Inline function 'kotlin.js.jsBitwiseOr' call
  return Math.random() * 4.294967296E9 | 0;
}
function objectCreate(proto) {
  proto = proto === VOID ? null : proto;
  return Object.create(proto);
}
function defineProp(obj, name, getter, setter, enumerable) {
  return Object.defineProperty(obj, name, {configurable: true, get: getter, set: setter, enumerable: enumerable});
}
function toString_1(o) {
  var tmp;
  if (o == null) {
    tmp = 'null';
  } else if (isArrayish(o)) {
    tmp = '[...]';
  } else if (!(typeof o.toString === 'function')) {
    tmp = anyToString(o);
  } else {
    // Inline function 'kotlin.js.unsafeCast' call
    tmp = o.toString();
  }
  return tmp;
}
function anyToString(o) {
  return Object.prototype.toString.call(o);
}
function hashCode_0(obj) {
  if (obj == null)
    return 0;
  var typeOf = typeof obj;
  var tmp;
  switch (typeOf) {
    case 'object':
      tmp = 'function' === typeof obj.hashCode ? obj.hashCode() : getObjectHashCode(obj);
      break;
    case 'function':
      tmp = getObjectHashCode(obj);
      break;
    case 'number':
      tmp = getNumberHashCode(obj);
      break;
    case 'boolean':
      // Inline function 'kotlin.js.unsafeCast' call

      tmp = getBooleanHashCode(obj);
      break;
    case 'string':
      tmp = getStringHashCode(String(obj));
      break;
    case 'bigint':
      // Inline function 'kotlin.js.unsafeCast' call

      tmp = getBigIntHashCode(obj);
      break;
    case 'symbol':
      tmp = getSymbolHashCode(obj);
      break;
    default:
      tmp = function () {
        throw new Error('Unexpected typeof `' + typeOf + '`');
      }();
      break;
  }
  return tmp;
}
function getBooleanHashCode(value) {
  return value ? 1231 : 1237;
}
function getStringHashCode(str) {
  var hash = 0;
  var length = str.length;
  var inductionVariable = 0;
  var last = length - 1 | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.js.asDynamic' call
      var code = str.charCodeAt(i);
      hash = imul_0(hash, 31) + code | 0;
    }
     while (!(i === last));
  return hash;
}
function getBigIntHashCode(value) {
  var shiftNumber = BigInt(32);
  var mask = BigInt(4.294967295E9);
  var bigNumber = abs(value);
  var hashCode = 0;
  var tmp;
  // Inline function 'kotlin.js.internal.isNegative' call
  if (value < 0) {
    tmp = -1;
  } else {
    tmp = 1;
  }
  var signum = tmp;
  $l$loop: while (true) {
    // Inline function 'kotlin.js.internal.isZero' call
    if (!!(bigNumber == 0)) {
      break $l$loop;
    }
    // Inline function 'kotlin.js.internal.and' call
    // Inline function 'kotlin.js.jsBitwiseAnd' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.internal.toNumber' call
    var self_0 = bigNumber & mask;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var chunk = Number(self_0);
    hashCode = imul_0(31, hashCode) + chunk | 0;
    // Inline function 'kotlin.js.internal.shr' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    bigNumber = bigNumber >> shiftNumber;
  }
  return imul_0(hashCode, signum);
}
function getSymbolHashCode(value) {
  var hashCodeMap = symbolIsSharable(value) ? getSymbolMap() : getSymbolWeakMap();
  var cachedHashCode = hashCodeMap.get(value);
  if (cachedHashCode !== VOID)
    return cachedHashCode;
  var hash = calculateRandomHash();
  hashCodeMap.set(value, hash);
  return hash;
}
function symbolIsSharable(symbol) {
  return Symbol.keyFor(symbol) != VOID;
}
function getSymbolMap() {
  if (symbolMap === VOID) {
    symbolMap = new Map();
  }
  return symbolMap;
}
function getSymbolWeakMap() {
  if (symbolWeakMap === VOID) {
    symbolWeakMap = new WeakMap();
  }
  return symbolWeakMap;
}
var symbolMap;
var symbolWeakMap;
function equals(obj1, obj2) {
  if (obj1 == null) {
    return obj2 == null;
  }
  if (obj2 == null) {
    return false;
  }
  if (typeof obj1 === 'object' && typeof obj1.equals === 'function') {
    return obj1.equals(obj2);
  }
  if (obj1 !== obj1) {
    return obj2 !== obj2;
  }
  if (typeof obj1 === 'number' && typeof obj2 === 'number') {
    var tmp;
    if (obj1 === obj2) {
      var tmp_0;
      if (obj1 !== 0) {
        tmp_0 = true;
      } else {
        // Inline function 'kotlin.js.asDynamic' call
        var tmp_1 = 1 / obj1;
        // Inline function 'kotlin.js.asDynamic' call
        tmp_0 = tmp_1 === 1 / obj2;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  }
  return obj1 === obj2;
}
function boxIntrinsic(x) {
  var message = 'Should be lowered';
  throw IllegalStateException_init_$Create$_0(toString_1(message));
}
function unboxIntrinsic(x) {
  var message = 'Should be lowered';
  throw IllegalStateException_init_$Create$_0(toString_1(message));
}
function captureStack(instance, constructorFunction) {
  if (Error.captureStackTrace != null) {
    Error.captureStackTrace(instance, constructorFunction);
  } else {
    // Inline function 'kotlin.js.asDynamic' call
    instance.stack = (new Error()).stack;
  }
}
function protoOf(constructor) {
  return constructor.prototype;
}
function defineMessage(message, cause) {
  var tmp;
  if (isUndefined(message)) {
    var tmp_0;
    if (isUndefined(cause)) {
      tmp_0 = message;
    } else {
      var tmp1_elvis_lhs = cause == null ? null : cause.toString();
      tmp_0 = tmp1_elvis_lhs == null ? VOID : tmp1_elvis_lhs;
    }
    tmp = tmp_0;
  } else {
    tmp = message == null ? VOID : message;
  }
  return tmp;
}
function isUndefined(value) {
  return value === VOID;
}
function extendThrowable(this_, message, cause) {
  defineFieldOnInstance(this_, 'message', defineMessage(message, cause));
  defineFieldOnInstance(this_, 'cause', cause);
  defineFieldOnInstance(this_, 'name', Object.getPrototypeOf(this_).constructor.name);
}
function defineFieldOnInstance(this_, name, value) {
  Object.defineProperty(this_, name, {configurable: true, writable: true, value: value});
}
function ensureNotNull(v) {
  var tmp;
  if (v == null) {
    THROW_NPE();
  } else {
    tmp = v;
  }
  return tmp;
}
function THROW_NPE() {
  throw NullPointerException_init_$Create$();
}
function noWhenBranchMatchedException() {
  throw NoWhenBranchMatchedException_init_$Create$();
}
function THROW_CCE() {
  throw ClassCastException_init_$Create$();
}
function createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity) {
  var undef = VOID;
  var iid = kind === 'interface' ? generateInterfaceId() : VOID;
  return {kind: kind, simpleName: name, associatedObjectKey: associatedObjectKey, associatedObjects: associatedObjects, suspendArity: suspendArity, $kClass$: undef, defaultConstructor: defaultConstructor, iid: iid};
}
function generateInterfaceId() {
  if (globalInterfaceId === VOID) {
    globalInterfaceId = 0;
  }
  // Inline function 'kotlin.js.unsafeCast' call
  globalInterfaceId = globalInterfaceId + 1 | 0;
  // Inline function 'kotlin.js.unsafeCast' call
  return globalInterfaceId;
}
var globalInterfaceId;
function initMetadataForClass(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
  var kind = 'class';
  initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
}
function initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
  if (!(parent == null)) {
    ctor.prototype = Object.create(parent.prototype);
    ctor.prototype.constructor = ctor;
  }
  var metadata = createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity);
  ctor.$metadata$ = metadata;
  if (!(interfaces == null)) {
    var receiver = !equals(metadata.iid, VOID) ? ctor : ctor.prototype;
    receiver.$imask$ = implement(interfaces);
  }
}
function initMetadataForObject(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
  var kind = 'object';
  initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
}
function initMetadataForInterface(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
  var kind = 'interface';
  initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
}
function initMetadataForLambda(ctor, parent, interfaces, suspendArity) {
  initMetadataForClass(ctor, 'Lambda', VOID, parent, interfaces, suspendArity, VOID, VOID);
}
function initMetadataForCoroutine(ctor, parent, interfaces, suspendArity) {
  initMetadataForClass(ctor, 'Coroutine', VOID, parent, interfaces, suspendArity, VOID, VOID);
}
function initMetadataForFunctionReference(ctor, parent, interfaces, suspendArity) {
  initMetadataForClass(ctor, 'FunctionReference', VOID, parent, interfaces, suspendArity, VOID, VOID);
}
function initMetadataForCompanion(ctor, parent, interfaces, suspendArity) {
  initMetadataForObject(ctor, 'Companion', VOID, parent, interfaces, suspendArity, VOID, VOID);
}
function numberToInt(a) {
  var tmp;
  if (a instanceof Long) {
    tmp = convertToInt(a);
  } else {
    tmp = doubleToInt(a);
  }
  return tmp;
}
function doubleToInt(a) {
  var tmp;
  if (a > 2147483647) {
    tmp = 2147483647;
  } else if (a < -2147483648) {
    tmp = -2147483648;
  } else {
    // Inline function 'kotlin.js.jsBitwiseOr' call
    tmp = a | 0;
  }
  return tmp;
}
function toShort(a) {
  // Inline function 'kotlin.js.unsafeCast' call
  return a << 16 >> 16;
}
function DoubleCompanionObject() {
  this.MIN_VALUE = 4.9E-324;
  this.MAX_VALUE = 1.7976931348623157E308;
  this.POSITIVE_INFINITY = Infinity;
  this.NEGATIVE_INFINITY = -Infinity;
  this.NaN = NaN;
  this.SIZE_BYTES = 8;
  this.SIZE_BITS = 64;
}
protoOf(DoubleCompanionObject).s1 = function () {
  return this.MIN_VALUE;
};
protoOf(DoubleCompanionObject).t1 = function () {
  return this.MAX_VALUE;
};
protoOf(DoubleCompanionObject).u1 = function () {
  return this.POSITIVE_INFINITY;
};
protoOf(DoubleCompanionObject).v1 = function () {
  return this.NEGATIVE_INFINITY;
};
protoOf(DoubleCompanionObject).w1 = function () {
  return this.NaN;
};
protoOf(DoubleCompanionObject).x1 = function () {
  return this.SIZE_BYTES;
};
protoOf(DoubleCompanionObject).y1 = function () {
  return this.SIZE_BITS;
};
var DoubleCompanionObject_instance;
function DoubleCompanionObject_getInstance() {
  return DoubleCompanionObject_instance;
}
function numberRangeToNumber(start, endInclusive) {
  return new IntRange(start, endInclusive);
}
function get_propertyRefClassMetadataCache() {
  _init_properties_reflectRuntime_kt__5r4uu3();
  return propertyRefClassMetadataCache;
}
var propertyRefClassMetadataCache;
function metadataObject() {
  _init_properties_reflectRuntime_kt__5r4uu3();
  return createMetadata('class', VOID, VOID, VOID, VOID, VOID);
}
function getPropertyCallableRef(name, paramCount, superType, getter, setter, linkageError) {
  linkageError = linkageError === VOID ? null : linkageError;
  _init_properties_reflectRuntime_kt__5r4uu3();
  getter.get = getter;
  getter.set = setter;
  if (!(linkageError == null)) {
    throwLinkageErrorInCallableName(getter, linkageError);
  } else {
    getter.callableName = name;
  }
  // Inline function 'kotlin.js.unsafeCast' call
  return getPropertyRefClass(getter, getKPropMetadata(paramCount, setter), getInterfaceMaskFor(getter, superType));
}
function throwLinkageErrorInCallableName(function_0, linkageError) {
  _init_properties_reflectRuntime_kt__5r4uu3();
  defineProp(function_0, 'callableName', throwLinkageErrorInCallableName$lambda(linkageError), VOID, true);
}
function getPropertyRefClass(obj, metadata, imask) {
  _init_properties_reflectRuntime_kt__5r4uu3();
  obj.$metadata$ = metadata;
  obj.constructor = obj;
  obj.$imask$ = imask;
  return obj;
}
function getKPropMetadata(paramCount, setter) {
  _init_properties_reflectRuntime_kt__5r4uu3();
  return get_propertyRefClassMetadataCache()[paramCount][setter == null ? 0 : 1];
}
function getInterfaceMaskFor(obj, superType) {
  _init_properties_reflectRuntime_kt__5r4uu3();
  var tmp0_elvis_lhs = obj.$imask$;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$2 = [superType];
    tmp = implement(tmp$ret$2);
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
}
function throwLinkageErrorInCallableName$lambda($linkageError) {
  return function () {
    throwIrLinkageError($linkageError);
  };
}
var properties_initialized_reflectRuntime_kt_inkhwd;
function _init_properties_reflectRuntime_kt__5r4uu3() {
  if (!properties_initialized_reflectRuntime_kt_inkhwd) {
    properties_initialized_reflectRuntime_kt_inkhwd = true;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = [metadataObject(), metadataObject()];
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_0 = [metadataObject(), metadataObject()];
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    propertyRefClassMetadataCache = [tmp, tmp_0, [metadataObject(), metadataObject()]];
  }
}
function isArrayish(o) {
  return isJsArray(o) || isView(o);
}
function isJsArray(obj) {
  // Inline function 'kotlin.js.unsafeCast' call
  return Array.isArray(obj);
}
function isInterface(obj, iface) {
  return isInterfaceImpl(obj, iface.$metadata$.iid);
}
function isInterfaceImpl(obj, iface) {
  // Inline function 'kotlin.js.unsafeCast' call
  var tmp0_elvis_lhs = obj.$imask$;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return false;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var mask = tmp;
  return isBitSet(mask, iface);
}
function isArray(obj) {
  var tmp;
  if (isJsArray(obj)) {
    // Inline function 'kotlin.js.asDynamic' call
    tmp = !obj.$type$;
  } else {
    tmp = false;
  }
  return tmp;
}
function isNumber(a) {
  var tmp;
  if (typeof a === 'number') {
    tmp = true;
  } else {
    tmp = a instanceof Long;
  }
  return tmp;
}
function isComparable(value) {
  var type = typeof value;
  return type === 'string' || type === 'boolean' || isNumber(value) || isInterface(value, Comparable);
}
function isCharSequence(value) {
  return typeof value === 'string' || isInterface(value, CharSequence);
}
function isShortArray(a) {
  // Inline function 'kotlin.js.jsInstanceOf' call
  return a instanceof Int16Array;
}
function get_VOID() {
  _init_properties_void_kt__3zg9as();
  return VOID;
}
var VOID;
var properties_initialized_void_kt_e4ret2;
function _init_properties_void_kt__3zg9as() {
  if (!properties_initialized_void_kt_e4ret2) {
    properties_initialized_void_kt_e4ret2 = true;
    VOID = void 0;
  }
}
function asList(_this__u8e3s4) {
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return new ArrayList(_this__u8e3s4);
}
function copyOf(_this__u8e3s4, newSize) {
  // Inline function 'kotlin.require' call
  if (!(newSize >= 0)) {
    var message = 'Invalid new array size: ' + newSize + '.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return fillFrom(_this__u8e3s4, new Int32Array(newSize));
}
function copyOf_0(_this__u8e3s4, newSize) {
  // Inline function 'kotlin.require' call
  if (!(newSize >= 0)) {
    var message = 'Invalid new array size: ' + newSize + '.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return arrayCopyResize(_this__u8e3s4, newSize, null);
}
function fill(_this__u8e3s4, element, fromIndex, toIndex) {
  fromIndex = fromIndex === VOID ? 0 : fromIndex;
  toIndex = toIndex === VOID ? _this__u8e3s4.length : toIndex;
  Companion_instance_4.a2(fromIndex, toIndex, _this__u8e3s4.length);
  // Inline function 'kotlin.js.nativeFill' call
  // Inline function 'kotlin.js.asDynamic' call
  _this__u8e3s4.fill(element, fromIndex, toIndex);
}
function sortWith(_this__u8e3s4, comparator) {
  if (_this__u8e3s4.length > 1) {
    sortArrayWith(_this__u8e3s4, comparator);
  }
}
function fill_0(_this__u8e3s4, element, fromIndex, toIndex) {
  fromIndex = fromIndex === VOID ? 0 : fromIndex;
  toIndex = toIndex === VOID ? _this__u8e3s4.length : toIndex;
  Companion_instance_4.a2(fromIndex, toIndex, _this__u8e3s4.length);
  // Inline function 'kotlin.js.nativeFill' call
  // Inline function 'kotlin.js.asDynamic' call
  _this__u8e3s4.fill(element, fromIndex, toIndex);
}
function reverse(_this__u8e3s4) {
  var midPoint = (_this__u8e3s4.l() / 2 | 0) - 1 | 0;
  if (midPoint < 0)
    return Unit_instance;
  var reverseIndex = get_lastIndex_0(_this__u8e3s4);
  var inductionVariable = 0;
  if (inductionVariable <= midPoint)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp = _this__u8e3s4.q(index);
      _this__u8e3s4.b2(index, _this__u8e3s4.q(reverseIndex));
      _this__u8e3s4.b2(reverseIndex, tmp);
      reverseIndex = reverseIndex - 1 | 0;
    }
     while (!(index === midPoint));
}
function minOf(a, other) {
  var min = a;
  var inductionVariable = 0;
  var last = other.length;
  while (inductionVariable < last) {
    var e = other[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    // Inline function 'kotlin.comparisons.minOf' call
    var a_0 = min;
    min = Math.min(a_0, e);
  }
  return min;
}
function digitToIntImpl(_this__u8e3s4) {
  // Inline function 'kotlin.code' call
  var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
  var index = binarySearchRange(Digit_getInstance().c2_1, ch);
  var diff = ch - Digit_getInstance().c2_1[index] | 0;
  return diff < 10 ? diff : -1;
}
function binarySearchRange(array, needle) {
  var bottom = 0;
  var top = array.length - 1 | 0;
  var middle = -1;
  var value = 0;
  while (bottom <= top) {
    middle = (bottom + top | 0) / 2 | 0;
    value = array[middle];
    if (needle > value)
      bottom = middle + 1 | 0;
    else if (needle === value)
      return middle;
    else
      top = middle - 1 | 0;
  }
  return middle - (needle < value ? 1 : 0) | 0;
}
function Digit() {
  Digit_instance = this;
  var tmp = this;
  // Inline function 'kotlin.intArrayOf' call
  tmp.c2_1 = new Int32Array([48, 1632, 1776, 1984, 2406, 2534, 2662, 2790, 2918, 3046, 3174, 3302, 3430, 3558, 3664, 3792, 3872, 4160, 4240, 6112, 6160, 6470, 6608, 6784, 6800, 6992, 7088, 7232, 7248, 42528, 43216, 43264, 43472, 43504, 43600, 44016, 65296]);
}
var Digit_instance;
function Digit_getInstance() {
  if (Digit_instance == null)
    new Digit();
  return Digit_instance;
}
function isWhitespaceImpl(_this__u8e3s4) {
  // Inline function 'kotlin.code' call
  var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
  return (9 <= ch ? ch <= 13 : false) || (28 <= ch ? ch <= 32 : false) || ch === 160 || (ch > 4096 && (ch === 5760 || (8192 <= ch ? ch <= 8202 : false) || ch === 8232 || ch === 8233 || ch === 8239 || ch === 8287 || ch === 12288));
}
function Comparator() {
}
function isNaN_0(_this__u8e3s4) {
  return !(_this__u8e3s4 === _this__u8e3s4);
}
function isInfinite(_this__u8e3s4) {
  return _this__u8e3s4 === Infinity || _this__u8e3s4 === -Infinity;
}
function isFinite(_this__u8e3s4) {
  return !isInfinite(_this__u8e3s4) && !isNaN_0(_this__u8e3s4);
}
function toRawBits(_this__u8e3s4) {
  return doubleToRawBits(_this__u8e3s4);
}
function takeHighestOneBit(_this__u8e3s4) {
  var tmp;
  if (_this__u8e3s4 === 0) {
    tmp = 0;
  } else {
    // Inline function 'kotlin.countLeadingZeroBits' call
    tmp = 1 << (31 - clz32(_this__u8e3s4) | 0);
  }
  return tmp;
}
function Unit() {
}
protoOf(Unit).toString = function () {
  return 'kotlin.Unit';
};
var Unit_instance;
function Unit_getInstance() {
  return Unit_instance;
}
function collectionToArray(collection) {
  return collectionToArrayCommonImpl(collection);
}
function terminateCollectionToArray(collectionSize, array) {
  return array;
}
function arrayOfNulls(reference, size) {
  // Inline function 'kotlin.arrayOfNulls' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return Array(size);
}
function checkIndexOverflow(index) {
  if (index < 0) {
    throwIndexOverflow();
  }
  return index;
}
function mapCapacity(expectedSize) {
  return expectedSize;
}
function setOf(element) {
  return hashSetOf([element]);
}
function listOf(element) {
  // Inline function 'kotlin.arrayOf' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$2 = [element];
  return new ArrayList(tmp$ret$2);
}
function copyToArray(collection) {
  var tmp;
  // Inline function 'kotlin.js.asDynamic' call
  if (collection.toArray !== undefined) {
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    tmp = collection.toArray();
  } else {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = collectionToArray(collection);
  }
  return tmp;
}
function arrayCopy(source, destination, destinationOffset, startIndex, endIndex) {
  Companion_instance_4.a2(startIndex, endIndex, source.length);
  var rangeSize = endIndex - startIndex | 0;
  Companion_instance_4.a2(destinationOffset, destinationOffset + rangeSize | 0, destination.length);
  if (isView(destination) && isView(source)) {
    // Inline function 'kotlin.js.asDynamic' call
    var subrange = source.subarray(startIndex, endIndex);
    // Inline function 'kotlin.js.asDynamic' call
    destination.set(subrange, destinationOffset);
  } else {
    if (!(source === destination) || destinationOffset <= startIndex) {
      var inductionVariable = 0;
      if (inductionVariable < rangeSize)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          destination[destinationOffset + index | 0] = source[startIndex + index | 0];
        }
         while (inductionVariable < rangeSize);
    } else {
      var inductionVariable_0 = rangeSize - 1 | 0;
      if (0 <= inductionVariable_0)
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + -1 | 0;
          destination[destinationOffset + index_0 | 0] = source[startIndex + index_0 | 0];
        }
         while (0 <= inductionVariable_0);
    }
  }
}
function checkCountOverflow(count) {
  if (count < 0) {
    throwCountOverflow();
  }
  return count;
}
function sortWith_0(_this__u8e3s4, comparator) {
  collectionsSort(_this__u8e3s4, comparator);
}
function mapOf(pair) {
  return hashMapOf([pair]);
}
function collectionsSort(list, comparator) {
  if (list.l() <= 1)
    return Unit_instance;
  var array = copyToArray(list);
  sortArrayWith(array, comparator);
  var inductionVariable = 0;
  var last = array.length;
  if (inductionVariable < last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      list.b2(i, array[i]);
    }
     while (inductionVariable < last);
}
function AbstractMutableCollection() {
  AbstractCollection.call(this);
}
protoOf(AbstractMutableCollection).d2 = function (element) {
  this.e2();
  var iterator = this.i();
  while (iterator.j()) {
    if (equals(iterator.k(), element)) {
      iterator.f2();
      return true;
    }
  }
  return false;
};
protoOf(AbstractMutableCollection).p = function (elements) {
  this.e2();
  var modified = false;
  var _iterator__ex2g4s = elements.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    if (this.g(element))
      modified = true;
  }
  return modified;
};
protoOf(AbstractMutableCollection).toJSON = function () {
  return this.toArray();
};
protoOf(AbstractMutableCollection).e2 = function () {
};
function IteratorImpl($outer) {
  this.i2_1 = $outer;
  this.g2_1 = 0;
  this.h2_1 = -1;
}
protoOf(IteratorImpl).j = function () {
  return this.g2_1 < this.i2_1.l();
};
protoOf(IteratorImpl).k = function () {
  if (!this.j())
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.g2_1;
  this.g2_1 = _unary__edvuaz + 1 | 0;
  tmp.h2_1 = _unary__edvuaz;
  return this.i2_1.q(this.h2_1);
};
protoOf(IteratorImpl).f2 = function () {
  // Inline function 'kotlin.check' call
  if (!!(this.h2_1 === -1)) {
    var message = 'Call next() or previous() before removing element from the iterator.';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  this.i2_1.k2(this.h2_1);
  this.g2_1 = this.h2_1;
  this.h2_1 = -1;
};
function ListIteratorImpl($outer, index) {
  this.o2_1 = $outer;
  IteratorImpl.call(this, $outer);
  Companion_instance_4.p2(index, this.o2_1.l());
  this.g2_1 = index;
}
protoOf(ListIteratorImpl).q2 = function () {
  return this.g2_1 > 0;
};
protoOf(ListIteratorImpl).r2 = function () {
  return this.g2_1;
};
protoOf(ListIteratorImpl).s2 = function () {
  if (!this.q2())
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  this.g2_1 = this.g2_1 - 1 | 0;
  tmp.h2_1 = this.g2_1;
  return this.o2_1.q(this.h2_1);
};
protoOf(ListIteratorImpl).t2 = function () {
  return this.g2_1 - 1 | 0;
};
function AbstractMutableList() {
  AbstractMutableCollection.call(this);
  this.j2_1 = 0;
}
protoOf(AbstractMutableList).g = function (element) {
  this.e2();
  this.u2(this.l(), element);
  return true;
};
protoOf(AbstractMutableList).v2 = function () {
  this.e2();
  this.w2(0, this.l());
};
protoOf(AbstractMutableList).i = function () {
  return new IteratorImpl(this);
};
protoOf(AbstractMutableList).z = function (element) {
  return this.a1(element) >= 0;
};
protoOf(AbstractMutableList).a1 = function (element) {
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.collections.indexOfFirst' call
    var index = 0;
    var _iterator__ex2g4s = this.i();
    while (_iterator__ex2g4s.j()) {
      var item = _iterator__ex2g4s.k();
      if (equals(item, element)) {
        tmp$ret$1 = index;
        break $l$block;
      }
      index = index + 1 | 0;
    }
    tmp$ret$1 = -1;
  }
  return tmp$ret$1;
};
protoOf(AbstractMutableList).s = function (index) {
  return new ListIteratorImpl(this, index);
};
protoOf(AbstractMutableList).w2 = function (fromIndex, toIndex) {
  var iterator = this.s(fromIndex);
  // Inline function 'kotlin.repeat' call
  var times = toIndex - fromIndex | 0;
  var inductionVariable = 0;
  if (inductionVariable < times)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      iterator.k();
      iterator.f2();
    }
     while (inductionVariable < times);
};
protoOf(AbstractMutableList).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtList) : false))
    return false;
  return Companion_instance_4.x2(this, other);
};
protoOf(AbstractMutableList).hashCode = function () {
  return Companion_instance_4.y2(this);
};
function AbstractMutableMap() {
  AbstractMap.call(this);
  this.b3_1 = null;
  this.c3_1 = null;
}
function AbstractMutableSet() {
  AbstractMutableCollection.call(this);
}
protoOf(AbstractMutableSet).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtSet) : false))
    return false;
  return Companion_instance_6.h3(this, other);
};
protoOf(AbstractMutableSet).hashCode = function () {
  return Companion_instance_6.i3(this);
};
function arrayOfUninitializedElements(capacity) {
  // Inline function 'kotlin.require' call
  if (!(capacity >= 0)) {
    var message = 'capacity must be non-negative.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  // Inline function 'kotlin.arrayOfNulls' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return Array(capacity);
}
function resetRange(_this__u8e3s4, fromIndex, toIndex) {
  // Inline function 'kotlin.js.nativeFill' call
  // Inline function 'kotlin.js.asDynamic' call
  _this__u8e3s4.fill(null, fromIndex, toIndex);
}
function copyOfUninitializedElements(_this__u8e3s4, newSize) {
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  return copyOf_0(_this__u8e3s4, newSize);
}
function resetAt(_this__u8e3s4, index) {
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  _this__u8e3s4[index] = null;
}
function Companion_1() {
  Companion_instance_1 = this;
  var tmp = this;
  // Inline function 'kotlin.also' call
  var this_0 = ArrayList_init_$Create$_0(0);
  this_0.o_1 = true;
  tmp.j3_1 = this_0;
}
var Companion_instance_1;
function Companion_getInstance_1() {
  if (Companion_instance_1 == null)
    new Companion_1();
  return Companion_instance_1;
}
function ArrayList_init_$Init$($this) {
  // Inline function 'kotlin.emptyArray' call
  var tmp$ret$0 = [];
  ArrayList.call($this, tmp$ret$0);
  return $this;
}
function ArrayList_init_$Create$() {
  return ArrayList_init_$Init$(objectCreate(protoOf(ArrayList)));
}
function ArrayList_init_$Init$_0(initialCapacity, $this) {
  // Inline function 'kotlin.emptyArray' call
  var tmp$ret$0 = [];
  ArrayList.call($this, tmp$ret$0);
  // Inline function 'kotlin.require' call
  if (!(initialCapacity >= 0)) {
    var message = 'Negative initial capacity: ' + initialCapacity;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return $this;
}
function ArrayList_init_$Create$_0(initialCapacity) {
  return ArrayList_init_$Init$_0(initialCapacity, objectCreate(protoOf(ArrayList)));
}
function ArrayList_init_$Init$_1(elements, $this) {
  // Inline function 'kotlin.collections.toTypedArray' call
  var tmp$ret$0 = copyToArray(elements);
  ArrayList.call($this, tmp$ret$0);
  return $this;
}
function ArrayList_init_$Create$_1(elements) {
  return ArrayList_init_$Init$_1(elements, objectCreate(protoOf(ArrayList)));
}
function increaseLength($this, amount) {
  var previous = $this.l();
  // Inline function 'kotlin.js.asDynamic' call
  $this.n_1.length = $this.l() + amount | 0;
  return previous;
}
function rangeCheck($this, index) {
  // Inline function 'kotlin.apply' call
  Companion_instance_4.k3(index, $this.l());
  return index;
}
function insertionRangeCheck($this, index) {
  // Inline function 'kotlin.apply' call
  Companion_instance_4.p2(index, $this.l());
  return index;
}
function ArrayList(array) {
  Companion_getInstance_1();
  AbstractMutableList.call(this);
  this.n_1 = array;
  this.o_1 = false;
}
protoOf(ArrayList).l3 = function () {
  this.e2();
  this.o_1 = true;
  return this.l() > 0 ? this : Companion_getInstance_1().j3_1;
};
protoOf(ArrayList).l = function () {
  return this.n_1.length;
};
protoOf(ArrayList).q = function (index) {
  var tmp = this.n_1[rangeCheck(this, index)];
  return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
};
protoOf(ArrayList).b2 = function (index, element) {
  this.e2();
  rangeCheck(this, index);
  // Inline function 'kotlin.apply' call
  var this_0 = this.n_1[index];
  this.n_1[index] = element;
  var tmp = this_0;
  return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
};
protoOf(ArrayList).g = function (element) {
  this.e2();
  // Inline function 'kotlin.js.asDynamic' call
  this.n_1.push(element);
  this.j2_1 = this.j2_1 + 1 | 0;
  return true;
};
protoOf(ArrayList).u2 = function (index, element) {
  this.e2();
  // Inline function 'kotlin.js.asDynamic' call
  this.n_1.splice(insertionRangeCheck(this, index), 0, element);
  this.j2_1 = this.j2_1 + 1 | 0;
};
protoOf(ArrayList).p = function (elements) {
  this.e2();
  if (elements.r())
    return false;
  var offset = increaseLength(this, elements.l());
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index = 0;
  var _iterator__ex2g4s = elements.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var index_0 = checkIndexOverflow(_unary__edvuaz);
    this.n_1[offset + index_0 | 0] = item;
  }
  this.j2_1 = this.j2_1 + 1 | 0;
  return true;
};
protoOf(ArrayList).k2 = function (index) {
  this.e2();
  rangeCheck(this, index);
  this.j2_1 = this.j2_1 + 1 | 0;
  var tmp;
  if (index === get_lastIndex_0(this)) {
    // Inline function 'kotlin.js.asDynamic' call
    tmp = this.n_1.pop();
  } else {
    // Inline function 'kotlin.js.asDynamic' call
    tmp = this.n_1.splice(index, 1)[0];
  }
  return tmp;
};
protoOf(ArrayList).d2 = function (element) {
  this.e2();
  var inductionVariable = 0;
  var last = this.n_1.length - 1 | 0;
  if (inductionVariable <= last)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (equals(this.n_1[index], element)) {
        // Inline function 'kotlin.js.asDynamic' call
        this.n_1.splice(index, 1);
        this.j2_1 = this.j2_1 + 1 | 0;
        return true;
      }
    }
     while (inductionVariable <= last);
  return false;
};
protoOf(ArrayList).w2 = function (fromIndex, toIndex) {
  this.e2();
  this.j2_1 = this.j2_1 + 1 | 0;
  // Inline function 'kotlin.js.asDynamic' call
  this.n_1.splice(fromIndex, toIndex - fromIndex | 0);
};
protoOf(ArrayList).v2 = function () {
  this.e2();
  var tmp = this;
  // Inline function 'kotlin.emptyArray' call
  tmp.n_1 = [];
  this.j2_1 = this.j2_1 + 1 | 0;
};
protoOf(ArrayList).a1 = function (element) {
  return indexOf(this.n_1, element);
};
protoOf(ArrayList).toString = function () {
  return arrayToString(this.n_1);
};
protoOf(ArrayList).m3 = function () {
  return [].slice.call(this.n_1);
};
protoOf(ArrayList).toArray = function () {
  return this.m3();
};
protoOf(ArrayList).e2 = function () {
  if (this.o_1)
    throw UnsupportedOperationException_init_$Create$();
};
var _stableSortingIsSupported;
function sortArrayWith(array, comparator) {
  if (getStableSortingIsSupported()) {
    var comparison = sortArrayWith$lambda(comparator);
    // Inline function 'kotlin.js.asDynamic' call
    array.sort(comparison);
  } else {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    mergeSort(array, 0, get_lastIndex(array), comparator);
  }
}
function getStableSortingIsSupported() {
  var tmp0_safe_receiver = _stableSortingIsSupported;
  if (tmp0_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    return tmp0_safe_receiver;
  }
  _stableSortingIsSupported = false;
  // Inline function 'kotlin.js.unsafeCast' call
  var array = [];
  var inductionVariable = 0;
  if (inductionVariable < 600)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.js.asDynamic' call
      array.push(index);
    }
     while (inductionVariable < 600);
  var comparison = getStableSortingIsSupported$lambda;
  // Inline function 'kotlin.js.asDynamic' call
  array.sort(comparison);
  var inductionVariable_0 = 1;
  var last = array.length;
  if (inductionVariable_0 < last)
    do {
      var index_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var a = array[index_0 - 1 | 0];
      var b = array[index_0];
      if ((a & 3) === (b & 3) && a >= b)
        return false;
    }
     while (inductionVariable_0 < last);
  _stableSortingIsSupported = true;
  return true;
}
function mergeSort(array, start, endInclusive, comparator) {
  // Inline function 'kotlin.arrayOfNulls' call
  var size = array.length;
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.js.asDynamic' call
  var buffer = Array(size);
  var result = mergeSort_0(array, buffer, start, endInclusive, comparator);
  if (!(result === array)) {
    var inductionVariable = start;
    if (inductionVariable <= endInclusive)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        array[i] = result[i];
      }
       while (!(i === endInclusive));
  }
}
function mergeSort_0(array, buffer, start, end, comparator) {
  if (start === end) {
    return array;
  }
  var median = (start + end | 0) / 2 | 0;
  var left = mergeSort_0(array, buffer, start, median, comparator);
  var right = mergeSort_0(array, buffer, median + 1 | 0, end, comparator);
  var target = left === buffer ? array : buffer;
  var leftIndex = start;
  var rightIndex = median + 1 | 0;
  var inductionVariable = start;
  if (inductionVariable <= end)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (leftIndex <= median && rightIndex <= end) {
        var leftValue = left[leftIndex];
        var rightValue = right[rightIndex];
        if (comparator.compare(leftValue, rightValue) <= 0) {
          target[i] = leftValue;
          leftIndex = leftIndex + 1 | 0;
        } else {
          target[i] = rightValue;
          rightIndex = rightIndex + 1 | 0;
        }
      } else if (leftIndex <= median) {
        target[i] = left[leftIndex];
        leftIndex = leftIndex + 1 | 0;
      } else {
        target[i] = right[rightIndex];
        rightIndex = rightIndex + 1 | 0;
      }
    }
     while (!(i === end));
  return target;
}
function sortArrayWith$lambda($comparator) {
  return function (a, b) {
    return $comparator.compare(a, b);
  };
}
function getStableSortingIsSupported$lambda(a, b) {
  return (a & 3) - (b & 3) | 0;
}
function HashMap_init_$Init$(internalMap, $this) {
  AbstractMutableMap.call($this);
  HashMap.call($this);
  $this.r3_1 = internalMap;
  return $this;
}
function HashMap_init_$Init$_0($this) {
  HashMap_init_$Init$(InternalHashMap_init_$Create$(), $this);
  return $this;
}
function HashMap_init_$Create$() {
  return HashMap_init_$Init$_0(objectCreate(protoOf(HashMap)));
}
function HashMap_init_$Init$_1(initialCapacity, loadFactor, $this) {
  HashMap_init_$Init$(InternalHashMap_init_$Create$_2(initialCapacity, loadFactor), $this);
  return $this;
}
function HashMap_init_$Init$_2(initialCapacity, $this) {
  HashMap_init_$Init$_1(initialCapacity, 1.0, $this);
  return $this;
}
function HashMap_init_$Create$_0(initialCapacity) {
  return HashMap_init_$Init$_2(initialCapacity, objectCreate(protoOf(HashMap)));
}
function HashMap_init_$Init$_3(original, $this) {
  HashMap_init_$Init$(InternalHashMap_init_$Create$_1(original), $this);
  return $this;
}
protoOf(HashMap).e1 = function (key) {
  return this.r3_1.t3(key);
};
protoOf(HashMap).g1 = function () {
  var tmp0_elvis_lhs = this.s3_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    // Inline function 'kotlin.also' call
    var this_0 = new HashMapEntrySet(this.r3_1);
    this.s3_1 = this_0;
    tmp = this_0;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  return tmp;
};
protoOf(HashMap).f1 = function (key) {
  return this.r3_1.f1(key);
};
protoOf(HashMap).d3 = function (key, value) {
  return this.r3_1.d3(key, value);
};
protoOf(HashMap).u3 = function (key) {
  return this.r3_1.u3(key);
};
protoOf(HashMap).l = function () {
  return this.r3_1.l();
};
function HashMap() {
  this.s3_1 = null;
}
function HashMapEntrySet(backing) {
  HashMapEntrySetBase.call(this, backing);
}
protoOf(HashMapEntrySet).i = function () {
  return this.w3_1.x3();
};
function HashMapEntrySetBase(backing) {
  AbstractMutableSet.call(this);
  this.w3_1 = backing;
}
protoOf(HashMapEntrySetBase).l = function () {
  return this.w3_1.l();
};
protoOf(HashMapEntrySetBase).r = function () {
  return this.w3_1.l() === 0;
};
protoOf(HashMapEntrySetBase).y3 = function (element) {
  return this.w3_1.b4(element);
};
protoOf(HashMapEntrySetBase).z = function (element) {
  if (!(!(element == null) ? isInterface(element, Entry) : false))
    return false;
  return this.y3((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
};
protoOf(HashMapEntrySetBase).z3 = function (element) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapEntrySetBase).g = function (element) {
  return this.z3((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
};
protoOf(HashMapEntrySetBase).p = function (elements) {
  throw UnsupportedOperationException_init_$Create$();
};
protoOf(HashMapEntrySetBase).a4 = function (element) {
  return this.w3_1.c4(element);
};
protoOf(HashMapEntrySetBase).d2 = function (element) {
  if (!(!(element == null) ? isInterface(element, Entry) : false))
    return false;
  return this.a4((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
};
protoOf(HashMapEntrySetBase).b1 = function (elements) {
  return this.w3_1.d4(elements);
};
protoOf(HashMapEntrySetBase).e2 = function () {
  return this.w3_1.e4();
};
function HashSet_init_$Init$(map, $this) {
  AbstractMutableSet.call($this);
  HashSet.call($this);
  $this.y_1 = map;
  return $this;
}
function HashSet_init_$Init$_0($this) {
  HashSet_init_$Init$(InternalHashMap_init_$Create$(), $this);
  return $this;
}
function HashSet_init_$Create$() {
  return HashSet_init_$Init$_0(objectCreate(protoOf(HashSet)));
}
function HashSet_init_$Init$_1(elements, $this) {
  HashSet_init_$Init$(InternalHashMap_init_$Create$_0(elements.l()), $this);
  var _iterator__ex2g4s = elements.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    $this.y_1.d3(element, true);
  }
  return $this;
}
function HashSet_init_$Init$_2(initialCapacity, loadFactor, $this) {
  HashSet_init_$Init$(InternalHashMap_init_$Create$_2(initialCapacity, loadFactor), $this);
  return $this;
}
function HashSet_init_$Init$_3(initialCapacity, $this) {
  HashSet_init_$Init$_2(initialCapacity, 1.0, $this);
  return $this;
}
function HashSet_init_$Create$_0(initialCapacity) {
  return HashSet_init_$Init$_3(initialCapacity, objectCreate(protoOf(HashSet)));
}
protoOf(HashSet).g = function (element) {
  return this.y_1.d3(element, true) == null;
};
protoOf(HashSet).z = function (element) {
  return this.y_1.t3(element);
};
protoOf(HashSet).r = function () {
  return this.y_1.l() === 0;
};
protoOf(HashSet).i = function () {
  return this.y_1.f4();
};
protoOf(HashSet).d2 = function (element) {
  return !(this.y_1.u3(element) == null);
};
protoOf(HashSet).l = function () {
  return this.y_1.l();
};
function HashSet() {
}
function computeHashSize($this, capacity) {
  return takeHighestOneBit(imul_0(coerceAtLeast_0(capacity, 1), 3));
}
function computeShift($this, hashSize) {
  // Inline function 'kotlin.countLeadingZeroBits' call
  return clz32(hashSize) + 1 | 0;
}
function checkForComodification($this) {
  if (!($this.q4_1.n4_1 === $this.s4_1))
    throw ConcurrentModificationException_init_$Create$_0('The backing map has been modified after this entry was obtained.');
}
function InternalHashMap_init_$Init$($this) {
  InternalHashMap_init_$Init$_0(8, $this);
  return $this;
}
function InternalHashMap_init_$Create$() {
  return InternalHashMap_init_$Init$(objectCreate(protoOf(InternalHashMap)));
}
function InternalHashMap_init_$Init$_0(initialCapacity, $this) {
  InternalHashMap.call($this, arrayOfUninitializedElements(initialCapacity), null, new Int32Array(initialCapacity), new Int32Array(computeHashSize(Companion_instance_2, initialCapacity)), 2, 0);
  return $this;
}
function InternalHashMap_init_$Create$_0(initialCapacity) {
  return InternalHashMap_init_$Init$_0(initialCapacity, objectCreate(protoOf(InternalHashMap)));
}
function InternalHashMap_init_$Init$_1(original, $this) {
  InternalHashMap_init_$Init$_0(original.l(), $this);
  $this.t4(original);
  return $this;
}
function InternalHashMap_init_$Create$_1(original) {
  return InternalHashMap_init_$Init$_1(original, objectCreate(protoOf(InternalHashMap)));
}
function InternalHashMap_init_$Init$_2(initialCapacity, loadFactor, $this) {
  InternalHashMap_init_$Init$_0(initialCapacity, $this);
  // Inline function 'kotlin.require' call
  if (!(loadFactor > 0)) {
    var message = 'Non-positive load factor: ' + loadFactor;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return $this;
}
function InternalHashMap_init_$Create$_2(initialCapacity, loadFactor) {
  return InternalHashMap_init_$Init$_2(initialCapacity, loadFactor, objectCreate(protoOf(InternalHashMap)));
}
function _get_capacity__a9k9f3($this) {
  return $this.g4_1.length;
}
function _get_hashSize__tftcho($this) {
  return $this.j4_1.length;
}
function registerModification($this) {
  $this.n4_1 = $this.n4_1 + 1 | 0;
}
function ensureExtraCapacity($this, n) {
  if (shouldCompact($this, n)) {
    compact($this, true);
  } else {
    ensureCapacity($this, $this.l4_1 + n | 0);
  }
}
function shouldCompact($this, extraCapacity) {
  var spareCapacity = _get_capacity__a9k9f3($this) - $this.l4_1 | 0;
  var gaps = $this.l4_1 - $this.l() | 0;
  return spareCapacity < extraCapacity && (gaps + spareCapacity | 0) >= extraCapacity && gaps >= (_get_capacity__a9k9f3($this) / 4 | 0);
}
function ensureCapacity($this, minCapacity) {
  if (minCapacity < 0)
    throw RuntimeException_init_$Create$_0('too many elements');
  if (minCapacity > _get_capacity__a9k9f3($this)) {
    var newSize = Companion_instance_4.u4(_get_capacity__a9k9f3($this), minCapacity);
    $this.g4_1 = copyOfUninitializedElements($this.g4_1, newSize);
    var tmp = $this;
    var tmp0_safe_receiver = $this.h4_1;
    tmp.h4_1 = tmp0_safe_receiver == null ? null : copyOfUninitializedElements(tmp0_safe_receiver, newSize);
    $this.i4_1 = copyOf($this.i4_1, newSize);
    var newHashSize = computeHashSize(Companion_instance_2, newSize);
    if (newHashSize > _get_hashSize__tftcho($this)) {
      rehash($this, newHashSize);
    }
  }
}
function allocateValuesArray($this) {
  var curValuesArray = $this.h4_1;
  if (!(curValuesArray == null))
    return curValuesArray;
  var newValuesArray = arrayOfUninitializedElements(_get_capacity__a9k9f3($this));
  $this.h4_1 = newValuesArray;
  return newValuesArray;
}
function hash($this, key) {
  return key == null ? 0 : imul_0(hashCode_0(key), -1640531527) >>> $this.m4_1 | 0;
}
function compact($this, updateHashArray) {
  var i = 0;
  var j = 0;
  var valuesArray = $this.h4_1;
  while (i < $this.l4_1) {
    var hash = $this.i4_1[i];
    if (hash >= 0) {
      $this.g4_1[j] = $this.g4_1[i];
      if (!(valuesArray == null)) {
        valuesArray[j] = valuesArray[i];
      }
      if (updateHashArray) {
        $this.i4_1[j] = hash;
        $this.j4_1[hash] = j + 1 | 0;
      }
      j = j + 1 | 0;
    }
    i = i + 1 | 0;
  }
  resetRange($this.g4_1, j, $this.l4_1);
  if (valuesArray == null)
    null;
  else {
    resetRange(valuesArray, j, $this.l4_1);
  }
  $this.l4_1 = j;
}
function rehash($this, newHashSize) {
  registerModification($this);
  if ($this.l4_1 > $this.o4_1) {
    compact($this, false);
  }
  $this.j4_1 = new Int32Array(newHashSize);
  $this.m4_1 = computeShift(Companion_instance_2, newHashSize);
  var i = 0;
  while (i < $this.l4_1) {
    var _unary__edvuaz = i;
    i = _unary__edvuaz + 1 | 0;
    if (!putRehash($this, _unary__edvuaz)) {
      throw IllegalStateException_init_$Create$_0('This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?');
    }
  }
}
function putRehash($this, i) {
  var hash_0 = hash($this, $this.g4_1[i]);
  var probesLeft = $this.k4_1;
  while (true) {
    var index = $this.j4_1[hash_0];
    if (index === 0) {
      $this.j4_1[hash_0] = i + 1 | 0;
      $this.i4_1[i] = hash_0;
      return true;
    }
    probesLeft = probesLeft - 1 | 0;
    if (probesLeft < 0)
      return false;
    var _unary__edvuaz = hash_0;
    hash_0 = _unary__edvuaz - 1 | 0;
    if (_unary__edvuaz === 0)
      hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
  }
}
function findKey($this, key) {
  var hash_0 = hash($this, key);
  var probesLeft = $this.k4_1;
  while (true) {
    var index = $this.j4_1[hash_0];
    if (index === 0)
      return -1;
    if (index > 0 && equals($this.g4_1[index - 1 | 0], key))
      return index - 1 | 0;
    probesLeft = probesLeft - 1 | 0;
    if (probesLeft < 0)
      return -1;
    var _unary__edvuaz = hash_0;
    hash_0 = _unary__edvuaz - 1 | 0;
    if (_unary__edvuaz === 0)
      hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
  }
}
function addKey($this, key) {
  $this.e4();
  retry: while (true) {
    var hash_0 = hash($this, key);
    var tentativeMaxProbeDistance = coerceAtMost(imul_0($this.k4_1, 2), _get_hashSize__tftcho($this) / 2 | 0);
    var probeDistance = 0;
    while (true) {
      var index = $this.j4_1[hash_0];
      if (index <= 0) {
        if ($this.l4_1 >= _get_capacity__a9k9f3($this)) {
          ensureExtraCapacity($this, 1);
          continue retry;
        }
        var _unary__edvuaz = $this.l4_1;
        $this.l4_1 = _unary__edvuaz + 1 | 0;
        var putIndex = _unary__edvuaz;
        $this.g4_1[putIndex] = key;
        $this.i4_1[putIndex] = hash_0;
        $this.j4_1[hash_0] = putIndex + 1 | 0;
        $this.o4_1 = $this.o4_1 + 1 | 0;
        registerModification($this);
        if (probeDistance > $this.k4_1)
          $this.k4_1 = probeDistance;
        return putIndex;
      }
      if (equals($this.g4_1[index - 1 | 0], key)) {
        return -index | 0;
      }
      probeDistance = probeDistance + 1 | 0;
      if (probeDistance > tentativeMaxProbeDistance) {
        rehash($this, imul_0(_get_hashSize__tftcho($this), 2));
        continue retry;
      }
      var _unary__edvuaz_0 = hash_0;
      hash_0 = _unary__edvuaz_0 - 1 | 0;
      if (_unary__edvuaz_0 === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    }
  }
}
function removeEntryAt($this, index) {
  resetAt($this.g4_1, index);
  var tmp0_safe_receiver = $this.h4_1;
  if (tmp0_safe_receiver == null)
    null;
  else {
    resetAt(tmp0_safe_receiver, index);
  }
  removeHashAt($this, $this.i4_1[index]);
  $this.i4_1[index] = -1;
  $this.o4_1 = $this.o4_1 - 1 | 0;
  registerModification($this);
}
function removeHashAt($this, removedHash) {
  var hash_0 = removedHash;
  var hole = removedHash;
  var probeDistance = 0;
  var patchAttemptsLeft = coerceAtMost(imul_0($this.k4_1, 2), _get_hashSize__tftcho($this) / 2 | 0);
  while (true) {
    var _unary__edvuaz = hash_0;
    hash_0 = _unary__edvuaz - 1 | 0;
    if (_unary__edvuaz === 0)
      hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    probeDistance = probeDistance + 1 | 0;
    if (probeDistance > $this.k4_1) {
      $this.j4_1[hole] = 0;
      return Unit_instance;
    }
    var index = $this.j4_1[hash_0];
    if (index === 0) {
      $this.j4_1[hole] = 0;
      return Unit_instance;
    }
    if (index < 0) {
      $this.j4_1[hole] = -1;
      hole = hash_0;
      probeDistance = 0;
    } else {
      var otherHash = hash($this, $this.g4_1[index - 1 | 0]);
      if (((otherHash - hash_0 | 0) & (_get_hashSize__tftcho($this) - 1 | 0)) >= probeDistance) {
        $this.j4_1[hole] = index;
        $this.i4_1[index - 1 | 0] = hole;
        hole = hash_0;
        probeDistance = 0;
      }
    }
    patchAttemptsLeft = patchAttemptsLeft - 1 | 0;
    if (patchAttemptsLeft < 0) {
      $this.j4_1[hole] = -1;
      return Unit_instance;
    }
  }
}
function contentEquals($this, other) {
  return $this.o4_1 === other.l() && $this.d4(other.g1());
}
function putEntry($this, entry) {
  var index = addKey($this, entry.c1());
  var valuesArray = allocateValuesArray($this);
  if (index >= 0) {
    valuesArray[index] = entry.d1();
    return true;
  }
  var oldValue = valuesArray[(-index | 0) - 1 | 0];
  if (!equals(entry.d1(), oldValue)) {
    valuesArray[(-index | 0) - 1 | 0] = entry.d1();
    return true;
  }
  return false;
}
function putAllEntries($this, from) {
  if (from.r())
    return false;
  ensureExtraCapacity($this, from.l());
  var it = from.i();
  var updated = false;
  while (it.j()) {
    if (putEntry($this, it.k()))
      updated = true;
  }
  return updated;
}
function Companion_2() {
  this.v4_1 = -1640531527;
  this.w4_1 = 8;
  this.x4_1 = 2;
  this.y4_1 = -1;
}
var Companion_instance_2;
function Companion_getInstance_2() {
  return Companion_instance_2;
}
function Itr(map) {
  this.z4_1 = map;
  this.a5_1 = 0;
  this.b5_1 = -1;
  this.c5_1 = this.z4_1.n4_1;
  this.d5();
}
protoOf(Itr).d5 = function () {
  while (this.a5_1 < this.z4_1.l4_1 && this.z4_1.i4_1[this.a5_1] < 0) {
    this.a5_1 = this.a5_1 + 1 | 0;
  }
};
protoOf(Itr).j = function () {
  return this.a5_1 < this.z4_1.l4_1;
};
protoOf(Itr).f2 = function () {
  this.e5();
  // Inline function 'kotlin.check' call
  if (!!(this.b5_1 === -1)) {
    var message = 'Call next() before removing element from the iterator.';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  this.z4_1.e4();
  removeEntryAt(this.z4_1, this.b5_1);
  this.b5_1 = -1;
  this.c5_1 = this.z4_1.n4_1;
};
protoOf(Itr).e5 = function () {
  if (!(this.z4_1.n4_1 === this.c5_1))
    throw ConcurrentModificationException_init_$Create$();
};
function KeysItr(map) {
  Itr.call(this, map);
}
protoOf(KeysItr).k = function () {
  this.e5();
  if (this.a5_1 >= this.z4_1.l4_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.a5_1;
  this.a5_1 = _unary__edvuaz + 1 | 0;
  tmp.b5_1 = _unary__edvuaz;
  var result = this.z4_1.g4_1[this.b5_1];
  this.d5();
  return result;
};
function EntriesItr(map) {
  Itr.call(this, map);
}
protoOf(EntriesItr).k = function () {
  this.e5();
  if (this.a5_1 >= this.z4_1.l4_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.a5_1;
  this.a5_1 = _unary__edvuaz + 1 | 0;
  tmp.b5_1 = _unary__edvuaz;
  var result = new EntryRef(this.z4_1, this.b5_1);
  this.d5();
  return result;
};
protoOf(EntriesItr).n5 = function () {
  if (this.a5_1 >= this.z4_1.l4_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.a5_1;
  this.a5_1 = _unary__edvuaz + 1 | 0;
  tmp.b5_1 = _unary__edvuaz;
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver = this.z4_1.g4_1[this.b5_1];
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
  var tmp_0 = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver_0 = ensureNotNull(this.z4_1.h4_1)[this.b5_1];
  var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
  var result = tmp_0 ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
  this.d5();
  return result;
};
protoOf(EntriesItr).o5 = function (sb) {
  if (this.a5_1 >= this.z4_1.l4_1)
    throw NoSuchElementException_init_$Create$();
  var tmp = this;
  var _unary__edvuaz = this.a5_1;
  this.a5_1 = _unary__edvuaz + 1 | 0;
  tmp.b5_1 = _unary__edvuaz;
  var key = this.z4_1.g4_1[this.b5_1];
  if (equals(key, this.z4_1))
    sb.r5('(this Map)');
  else
    sb.q5(key);
  sb.s5(_Char___init__impl__6a9atx(61));
  var value = ensureNotNull(this.z4_1.h4_1)[this.b5_1];
  if (equals(value, this.z4_1))
    sb.r5('(this Map)');
  else
    sb.q5(value);
  this.d5();
};
function EntryRef(map, index) {
  this.q4_1 = map;
  this.r4_1 = index;
  this.s4_1 = this.q4_1.n4_1;
}
protoOf(EntryRef).c1 = function () {
  checkForComodification(this);
  return this.q4_1.g4_1[this.r4_1];
};
protoOf(EntryRef).d1 = function () {
  checkForComodification(this);
  return ensureNotNull(this.q4_1.h4_1)[this.r4_1];
};
protoOf(EntryRef).equals = function (other) {
  var tmp;
  var tmp_0;
  if (!(other == null) ? isInterface(other, Entry) : false) {
    tmp_0 = equals(other.c1(), this.c1());
  } else {
    tmp_0 = false;
  }
  if (tmp_0) {
    tmp = equals(other.d1(), this.d1());
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(EntryRef).hashCode = function () {
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver = this.c1();
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
  var tmp = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  // Inline function 'kotlin.hashCode' call
  var tmp0_safe_receiver_0 = this.d1();
  var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
  return tmp ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
};
protoOf(EntryRef).toString = function () {
  return toString_0(this.c1()) + '=' + toString_0(this.d1());
};
function InternalHashMap(keysArray, valuesArray, presenceArray, hashArray, maxProbeDistance, length) {
  this.g4_1 = keysArray;
  this.h4_1 = valuesArray;
  this.i4_1 = presenceArray;
  this.j4_1 = hashArray;
  this.k4_1 = maxProbeDistance;
  this.l4_1 = length;
  this.m4_1 = computeShift(Companion_instance_2, _get_hashSize__tftcho(this));
  this.n4_1 = 0;
  this.o4_1 = 0;
  this.p4_1 = false;
}
protoOf(InternalHashMap).l = function () {
  return this.o4_1;
};
protoOf(InternalHashMap).f1 = function (key) {
  var index = findKey(this, key);
  if (index < 0)
    return null;
  return ensureNotNull(this.h4_1)[index];
};
protoOf(InternalHashMap).t3 = function (key) {
  return findKey(this, key) >= 0;
};
protoOf(InternalHashMap).d3 = function (key, value) {
  var index = addKey(this, key);
  var valuesArray = allocateValuesArray(this);
  if (index < 0) {
    var oldValue = valuesArray[(-index | 0) - 1 | 0];
    valuesArray[(-index | 0) - 1 | 0] = value;
    return oldValue;
  } else {
    valuesArray[index] = value;
    return null;
  }
};
protoOf(InternalHashMap).t4 = function (from) {
  this.e4();
  putAllEntries(this, from.g1());
};
protoOf(InternalHashMap).u3 = function (key) {
  this.e4();
  var index = findKey(this, key);
  if (index < 0)
    return null;
  var oldValue = ensureNotNull(this.h4_1)[index];
  removeEntryAt(this, index);
  return oldValue;
};
protoOf(InternalHashMap).equals = function (other) {
  var tmp;
  if (other === this) {
    tmp = true;
  } else {
    var tmp_0;
    if (!(other == null) ? isInterface(other, KtMap) : false) {
      tmp_0 = contentEquals(this, other);
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  }
  return tmp;
};
protoOf(InternalHashMap).hashCode = function () {
  var result = 0;
  var it = this.x3();
  while (it.j()) {
    result = result + it.n5() | 0;
  }
  return result;
};
protoOf(InternalHashMap).toString = function () {
  var sb = StringBuilder_init_$Create$(2 + imul_0(this.o4_1, 3) | 0);
  sb.r5('{');
  var i = 0;
  var it = this.x3();
  while (it.j()) {
    if (i > 0) {
      sb.r5(', ');
    }
    it.o5(sb);
    i = i + 1 | 0;
  }
  sb.r5('}');
  return sb.toString();
};
protoOf(InternalHashMap).e4 = function () {
  if (this.p4_1)
    throw UnsupportedOperationException_init_$Create$();
};
protoOf(InternalHashMap).b4 = function (entry) {
  var index = findKey(this, entry.c1());
  if (index < 0)
    return false;
  return equals(ensureNotNull(this.h4_1)[index], entry.d1());
};
protoOf(InternalHashMap).t5 = function (entry) {
  return this.b4(isInterface(entry, Entry) ? entry : THROW_CCE());
};
protoOf(InternalHashMap).c4 = function (entry) {
  this.e4();
  var index = findKey(this, entry.c1());
  if (index < 0)
    return false;
  if (!equals(ensureNotNull(this.h4_1)[index], entry.d1()))
    return false;
  removeEntryAt(this, index);
  return true;
};
protoOf(InternalHashMap).f4 = function () {
  return new KeysItr(this);
};
protoOf(InternalHashMap).x3 = function () {
  return new EntriesItr(this);
};
function InternalMap() {
}
function LinkedHashMap_init_$Init$($this) {
  HashMap_init_$Init$_0($this);
  LinkedHashMap.call($this);
  return $this;
}
function LinkedHashMap_init_$Create$() {
  return LinkedHashMap_init_$Init$(objectCreate(protoOf(LinkedHashMap)));
}
function LinkedHashMap_init_$Init$_0(initialCapacity, $this) {
  HashMap_init_$Init$_2(initialCapacity, $this);
  LinkedHashMap.call($this);
  return $this;
}
function LinkedHashMap_init_$Create$_0(initialCapacity) {
  return LinkedHashMap_init_$Init$_0(initialCapacity, objectCreate(protoOf(LinkedHashMap)));
}
function LinkedHashMap_init_$Init$_1(original, $this) {
  HashMap_init_$Init$_3(original, $this);
  LinkedHashMap.call($this);
  return $this;
}
function LinkedHashMap_init_$Create$_1(original) {
  return LinkedHashMap_init_$Init$_1(original, objectCreate(protoOf(LinkedHashMap)));
}
function LinkedHashMap() {
}
function LinkedHashSet_init_$Init$($this) {
  HashSet_init_$Init$_0($this);
  LinkedHashSet.call($this);
  return $this;
}
function LinkedHashSet_init_$Create$() {
  return LinkedHashSet_init_$Init$(objectCreate(protoOf(LinkedHashSet)));
}
function LinkedHashSet_init_$Init$_0(elements, $this) {
  HashSet_init_$Init$_1(elements, $this);
  LinkedHashSet.call($this);
  return $this;
}
function LinkedHashSet_init_$Create$_0(elements) {
  return LinkedHashSet_init_$Init$_0(elements, objectCreate(protoOf(LinkedHashSet)));
}
function LinkedHashSet_init_$Init$_1(initialCapacity, loadFactor, $this) {
  HashSet_init_$Init$_2(initialCapacity, loadFactor, $this);
  LinkedHashSet.call($this);
  return $this;
}
function LinkedHashSet_init_$Init$_2(initialCapacity, $this) {
  LinkedHashSet_init_$Init$_1(initialCapacity, 1.0, $this);
  return $this;
}
function LinkedHashSet_init_$Create$_1(initialCapacity) {
  return LinkedHashSet_init_$Init$_2(initialCapacity, objectCreate(protoOf(LinkedHashSet)));
}
protoOf(LinkedHashSet).e2 = function () {
  return this.y_1.e4();
};
function LinkedHashSet() {
}
function RandomAccess() {
}
function CoroutineImpl(resultContinuation) {
  InterceptedCoroutine.call(this);
  this.w5_1 = resultContinuation;
  this.x5_1 = 0;
  this.y5_1 = 0;
  this.z5_1 = null;
  this.a6_1 = null;
  this.b6_1 = null;
  var tmp = this;
  var tmp0_safe_receiver = this.w5_1;
  tmp.c6_1 = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.d6();
}
protoOf(CoroutineImpl).d6 = function () {
  return ensureNotNull(this.c6_1);
};
protoOf(CoroutineImpl).e6 = function (result) {
  var current = this;
  // Inline function 'kotlin.Result.getOrNull' call
  var tmp;
  if (_Result___get_isFailure__impl__jpiriv(result)) {
    tmp = null;
  } else {
    var tmp_0 = _Result___get_value__impl__bjfvqg(result);
    tmp = (tmp_0 == null ? true : !(tmp_0 == null)) ? tmp_0 : THROW_CCE();
  }
  var currentResult = tmp;
  var currentException = Result__exceptionOrNull_impl_p6xea9(result);
  while (true) {
    // Inline function 'kotlin.with' call
    var $this$with = current;
    if (currentException == null) {
      $this$with.z5_1 = currentResult;
    } else {
      $this$with.x5_1 = $this$with.y5_1;
      $this$with.a6_1 = currentException;
    }
    try {
      var outcome = $this$with.f6();
      if (outcome === get_COROUTINE_SUSPENDED())
        return Unit_instance;
      currentResult = outcome;
      currentException = null;
    } catch ($p) {
      var exception = $p;
      currentResult = null;
      // Inline function 'kotlin.js.unsafeCast' call
      currentException = exception;
    }
    $this$with.h6();
    var completion = ensureNotNull($this$with.w5_1);
    if (completion instanceof CoroutineImpl) {
      current = completion;
    } else {
      if (!(currentException == null)) {
        // Inline function 'kotlin.coroutines.resumeWithException' call
        // Inline function 'kotlin.Companion.failure' call
        var exception_0 = ensureNotNull(currentException);
        var tmp$ret$2 = _Result___init__impl__xyqfz8(createFailure(exception_0));
        completion.i6(tmp$ret$2);
      } else {
        // Inline function 'kotlin.coroutines.resume' call
        // Inline function 'kotlin.Companion.success' call
        var value = currentResult;
        var tmp$ret$4 = _Result___init__impl__xyqfz8(value);
        completion.i6(tmp$ret$4);
      }
      return Unit_instance;
    }
  }
};
protoOf(CoroutineImpl).i6 = function (result) {
  return this.e6(result);
};
function CompletedContinuation() {
}
protoOf(CompletedContinuation).d6 = function () {
  var message = 'This continuation is already complete';
  throw IllegalStateException_init_$Create$_0(toString_1(message));
};
protoOf(CompletedContinuation).e6 = function (result) {
  // Inline function 'kotlin.error' call
  var message = 'This continuation is already complete';
  throw IllegalStateException_init_$Create$_0(toString_1(message));
};
protoOf(CompletedContinuation).i6 = function (result) {
  return this.e6(result);
};
protoOf(CompletedContinuation).toString = function () {
  return 'This continuation is already complete';
};
var CompletedContinuation_instance;
function CompletedContinuation_getInstance() {
  return CompletedContinuation_instance;
}
function InterceptedCoroutine() {
  this.g6_1 = null;
}
protoOf(InterceptedCoroutine).h6 = function () {
  var intercepted = this.g6_1;
  if (!(intercepted == null) && !(intercepted === this)) {
    ensureNotNull(this.d6().j6(Key_instance)).k6(intercepted);
  }
  this.g6_1 = CompletedContinuation_instance;
};
function createCoroutineUnintercepted(_this__u8e3s4, receiver, completion) {
  // Inline function 'kotlin.coroutines.intrinsics.createCoroutineFromSuspendFunction' call
  return new createCoroutineUnintercepted$$inlined$createCoroutineFromSuspendFunction$1(completion, _this__u8e3s4, receiver, completion);
}
function invokeSuspendSuperTypeWithReceiver(_this__u8e3s4, receiver, completion) {
  throw new NotImplementedError('It is intrinsic method');
}
function createCoroutineUnintercepted$$inlined$createCoroutineFromSuspendFunction$1($completion, $this_createCoroutineUnintercepted, $receiver, $completion$1) {
  this.t6_1 = $this_createCoroutineUnintercepted;
  this.u6_1 = $receiver;
  this.v6_1 = $completion$1;
  CoroutineImpl.call(this, isInterface($completion, Continuation) ? $completion : THROW_CCE());
}
protoOf(createCoroutineUnintercepted$$inlined$createCoroutineFromSuspendFunction$1).f6 = function () {
  if (this.a6_1 != null)
    throw this.a6_1;
  // Inline function 'kotlin.js.asDynamic' call
  var a = this.t6_1;
  return typeof a === 'function' ? a(this.u6_1, this.v6_1) : this.t6_1.w6(this.u6_1, this.v6_1);
};
function Exception_init_$Init$($this) {
  extendThrowable($this);
  Exception.call($this);
  return $this;
}
function Exception_init_$Create$() {
  var tmp = Exception_init_$Init$(objectCreate(protoOf(Exception)));
  captureStack(tmp, Exception_init_$Create$);
  return tmp;
}
function Exception_init_$Init$_0(message, $this) {
  extendThrowable($this, message);
  Exception.call($this);
  return $this;
}
function Exception_init_$Create$_0(message) {
  var tmp = Exception_init_$Init$_0(message, objectCreate(protoOf(Exception)));
  captureStack(tmp, Exception_init_$Create$_0);
  return tmp;
}
function Exception() {
  captureStack(this, Exception);
}
function IllegalArgumentException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  IllegalArgumentException.call($this);
  return $this;
}
function IllegalArgumentException_init_$Create$() {
  var tmp = IllegalArgumentException_init_$Init$(objectCreate(protoOf(IllegalArgumentException)));
  captureStack(tmp, IllegalArgumentException_init_$Create$);
  return tmp;
}
function IllegalArgumentException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  IllegalArgumentException.call($this);
  return $this;
}
function IllegalArgumentException_init_$Create$_0(message) {
  var tmp = IllegalArgumentException_init_$Init$_0(message, objectCreate(protoOf(IllegalArgumentException)));
  captureStack(tmp, IllegalArgumentException_init_$Create$_0);
  return tmp;
}
function IllegalArgumentException() {
  captureStack(this, IllegalArgumentException);
}
function IllegalStateException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  IllegalStateException.call($this);
  return $this;
}
function IllegalStateException_init_$Create$() {
  var tmp = IllegalStateException_init_$Init$(objectCreate(protoOf(IllegalStateException)));
  captureStack(tmp, IllegalStateException_init_$Create$);
  return tmp;
}
function IllegalStateException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  IllegalStateException.call($this);
  return $this;
}
function IllegalStateException_init_$Create$_0(message) {
  var tmp = IllegalStateException_init_$Init$_0(message, objectCreate(protoOf(IllegalStateException)));
  captureStack(tmp, IllegalStateException_init_$Create$_0);
  return tmp;
}
function IllegalStateException() {
  captureStack(this, IllegalStateException);
}
function UnsupportedOperationException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  UnsupportedOperationException.call($this);
  return $this;
}
function UnsupportedOperationException_init_$Create$() {
  var tmp = UnsupportedOperationException_init_$Init$(objectCreate(protoOf(UnsupportedOperationException)));
  captureStack(tmp, UnsupportedOperationException_init_$Create$);
  return tmp;
}
function UnsupportedOperationException() {
  captureStack(this, UnsupportedOperationException);
}
function RuntimeException_init_$Init$($this) {
  Exception_init_$Init$($this);
  RuntimeException.call($this);
  return $this;
}
function RuntimeException_init_$Create$() {
  var tmp = RuntimeException_init_$Init$(objectCreate(protoOf(RuntimeException)));
  captureStack(tmp, RuntimeException_init_$Create$);
  return tmp;
}
function RuntimeException_init_$Init$_0(message, $this) {
  Exception_init_$Init$_0(message, $this);
  RuntimeException.call($this);
  return $this;
}
function RuntimeException_init_$Create$_0(message) {
  var tmp = RuntimeException_init_$Init$_0(message, objectCreate(protoOf(RuntimeException)));
  captureStack(tmp, RuntimeException_init_$Create$_0);
  return tmp;
}
function RuntimeException() {
  captureStack(this, RuntimeException);
}
function NoSuchElementException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  NoSuchElementException.call($this);
  return $this;
}
function NoSuchElementException_init_$Create$() {
  var tmp = NoSuchElementException_init_$Init$(objectCreate(protoOf(NoSuchElementException)));
  captureStack(tmp, NoSuchElementException_init_$Create$);
  return tmp;
}
function NoSuchElementException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  NoSuchElementException.call($this);
  return $this;
}
function NoSuchElementException_init_$Create$_0(message) {
  var tmp = NoSuchElementException_init_$Init$_0(message, objectCreate(protoOf(NoSuchElementException)));
  captureStack(tmp, NoSuchElementException_init_$Create$_0);
  return tmp;
}
function NoSuchElementException() {
  captureStack(this, NoSuchElementException);
}
function Error_init_$Init$($this) {
  extendThrowable($this);
  Error_0.call($this);
  return $this;
}
function Error_init_$Create$() {
  var tmp = Error_init_$Init$(objectCreate(protoOf(Error_0)));
  captureStack(tmp, Error_init_$Create$);
  return tmp;
}
function Error_init_$Init$_0(message, $this) {
  extendThrowable($this, message);
  Error_0.call($this);
  return $this;
}
function Error_0() {
  captureStack(this, Error_0);
}
function IndexOutOfBoundsException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  IndexOutOfBoundsException.call($this);
  return $this;
}
function IndexOutOfBoundsException_init_$Create$() {
  var tmp = IndexOutOfBoundsException_init_$Init$(objectCreate(protoOf(IndexOutOfBoundsException)));
  captureStack(tmp, IndexOutOfBoundsException_init_$Create$);
  return tmp;
}
function IndexOutOfBoundsException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  IndexOutOfBoundsException.call($this);
  return $this;
}
function IndexOutOfBoundsException_init_$Create$_0(message) {
  var tmp = IndexOutOfBoundsException_init_$Init$_0(message, objectCreate(protoOf(IndexOutOfBoundsException)));
  captureStack(tmp, IndexOutOfBoundsException_init_$Create$_0);
  return tmp;
}
function IndexOutOfBoundsException() {
  captureStack(this, IndexOutOfBoundsException);
}
function ConcurrentModificationException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  ConcurrentModificationException.call($this);
  return $this;
}
function ConcurrentModificationException_init_$Create$() {
  var tmp = ConcurrentModificationException_init_$Init$(objectCreate(protoOf(ConcurrentModificationException)));
  captureStack(tmp, ConcurrentModificationException_init_$Create$);
  return tmp;
}
function ConcurrentModificationException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  ConcurrentModificationException.call($this);
  return $this;
}
function ConcurrentModificationException_init_$Create$_0(message) {
  var tmp = ConcurrentModificationException_init_$Init$_0(message, objectCreate(protoOf(ConcurrentModificationException)));
  captureStack(tmp, ConcurrentModificationException_init_$Create$_0);
  return tmp;
}
function ConcurrentModificationException() {
  captureStack(this, ConcurrentModificationException);
}
function ArithmeticException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  ArithmeticException.call($this);
  return $this;
}
function ArithmeticException_init_$Create$() {
  var tmp = ArithmeticException_init_$Init$(objectCreate(protoOf(ArithmeticException)));
  captureStack(tmp, ArithmeticException_init_$Create$);
  return tmp;
}
function ArithmeticException_init_$Init$_0(message, $this) {
  RuntimeException_init_$Init$_0(message, $this);
  ArithmeticException.call($this);
  return $this;
}
function ArithmeticException_init_$Create$_0(message) {
  var tmp = ArithmeticException_init_$Init$_0(message, objectCreate(protoOf(ArithmeticException)));
  captureStack(tmp, ArithmeticException_init_$Create$_0);
  return tmp;
}
function ArithmeticException() {
  captureStack(this, ArithmeticException);
}
function NumberFormatException_init_$Init$($this) {
  IllegalArgumentException_init_$Init$($this);
  NumberFormatException.call($this);
  return $this;
}
function NumberFormatException_init_$Create$() {
  var tmp = NumberFormatException_init_$Init$(objectCreate(protoOf(NumberFormatException)));
  captureStack(tmp, NumberFormatException_init_$Create$);
  return tmp;
}
function NumberFormatException_init_$Init$_0(message, $this) {
  IllegalArgumentException_init_$Init$_0(message, $this);
  NumberFormatException.call($this);
  return $this;
}
function NumberFormatException_init_$Create$_0(message) {
  var tmp = NumberFormatException_init_$Init$_0(message, objectCreate(protoOf(NumberFormatException)));
  captureStack(tmp, NumberFormatException_init_$Create$_0);
  return tmp;
}
function NumberFormatException() {
  captureStack(this, NumberFormatException);
}
function NullPointerException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  NullPointerException.call($this);
  return $this;
}
function NullPointerException_init_$Create$() {
  var tmp = NullPointerException_init_$Init$(objectCreate(protoOf(NullPointerException)));
  captureStack(tmp, NullPointerException_init_$Create$);
  return tmp;
}
function NullPointerException() {
  captureStack(this, NullPointerException);
}
function NoWhenBranchMatchedException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  NoWhenBranchMatchedException.call($this);
  return $this;
}
function NoWhenBranchMatchedException_init_$Create$() {
  var tmp = NoWhenBranchMatchedException_init_$Init$(objectCreate(protoOf(NoWhenBranchMatchedException)));
  captureStack(tmp, NoWhenBranchMatchedException_init_$Create$);
  return tmp;
}
function NoWhenBranchMatchedException() {
  captureStack(this, NoWhenBranchMatchedException);
}
function ClassCastException_init_$Init$($this) {
  RuntimeException_init_$Init$($this);
  ClassCastException.call($this);
  return $this;
}
function ClassCastException_init_$Create$() {
  var tmp = ClassCastException_init_$Init$(objectCreate(protoOf(ClassCastException)));
  captureStack(tmp, ClassCastException_init_$Create$);
  return tmp;
}
function ClassCastException() {
  captureStack(this, ClassCastException);
}
function json(pairs) {
  var res = {};
  var inductionVariable = 0;
  var last = pairs.length;
  while (inductionVariable < last) {
    var _destruct__k2r9zo = pairs[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    var name = _destruct__k2r9zo.z6();
    var value = _destruct__k2r9zo.a7();
    res[name] = value;
  }
  return res;
}
function lazy(initializer) {
  return new UnsafeLazyImpl(initializer);
}
function fillFrom(src, dst) {
  var srcLen = src.length;
  var dstLen = dst.length;
  var index = 0;
  // Inline function 'kotlin.js.unsafeCast' call
  var arr = dst;
  while (index < srcLen && index < dstLen) {
    var tmp = index;
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    arr[tmp] = src[_unary__edvuaz];
  }
  return dst;
}
function arrayCopyResize(source, newSize, defaultValue) {
  // Inline function 'kotlin.js.unsafeCast' call
  var result = source.slice(0, newSize);
  // Inline function 'kotlin.copyArrayType' call
  if (source.$type$ !== undefined) {
    result.$type$ = source.$type$;
  }
  var index = source.length;
  if (newSize > index) {
    // Inline function 'kotlin.js.asDynamic' call
    result.length = newSize;
    while (index < newSize) {
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      result[_unary__edvuaz] = defaultValue;
    }
  }
  return result;
}
function roundToInt(_this__u8e3s4) {
  var tmp;
  if (isNaN_0(_this__u8e3s4)) {
    throw IllegalArgumentException_init_$Create$_0('Cannot round NaN value.');
  } else if (_this__u8e3s4 > 2147483647) {
    tmp = 2147483647;
  } else if (_this__u8e3s4 < -2147483648) {
    tmp = -2147483648;
  } else {
    tmp = numberToInt(Math.round(_this__u8e3s4));
  }
  return tmp;
}
function round(x) {
  if (!(x % 0.5 === 0.0)) {
    return Math.round(x);
  }
  // Inline function 'kotlin.math.floor' call
  var floor = Math.floor(x);
  var tmp;
  if (floor % 2 === 0.0) {
    tmp = floor;
  } else {
    // Inline function 'kotlin.math.ceil' call
    tmp = Math.ceil(x);
  }
  return tmp;
}
function nextDown(_this__u8e3s4) {
  var tmp;
  if (isNaN_0(_this__u8e3s4) || _this__u8e3s4 === -Infinity) {
    tmp = _this__u8e3s4;
  } else if (_this__u8e3s4 === 0.0) {
    tmp = -4.9E-324;
  } else {
    var tmp0 = toRawBits(_this__u8e3s4);
    // Inline function 'kotlin.Long.plus' call
    var other = _this__u8e3s4 > 0 ? -1 : 1;
    // Inline function 'kotlin.fromBits' call
    var bits = add(tmp0, fromInt(other));
    tmp = doubleFromBits(bits);
  }
  return tmp;
}
function get_INV_2_26() {
  _init_properties_PlatformRandom_kt__6kjv62();
  return INV_2_26;
}
var INV_2_26;
function get_INV_2_53() {
  _init_properties_PlatformRandom_kt__6kjv62();
  return INV_2_53;
}
var INV_2_53;
function doubleFromParts(hi26, low27) {
  _init_properties_PlatformRandom_kt__6kjv62();
  return hi26 * get_INV_2_26() + low27 * get_INV_2_53();
}
function defaultPlatformRandom() {
  _init_properties_PlatformRandom_kt__6kjv62();
  // Inline function 'kotlin.js.unsafeCast' call
  var tmp$ret$0 = Math.random() * Math.pow(2, 32) | 0;
  return Random_0(tmp$ret$0);
}
var properties_initialized_PlatformRandom_kt_uibhw8;
function _init_properties_PlatformRandom_kt__6kjv62() {
  if (!properties_initialized_PlatformRandom_kt_uibhw8) {
    properties_initialized_PlatformRandom_kt_uibhw8 = true;
    // Inline function 'kotlin.math.pow' call
    INV_2_26 = Math.pow(2.0, -26);
    // Inline function 'kotlin.math.pow' call
    INV_2_53 = Math.pow(2.0, -53);
  }
}
function KProperty1() {
}
function StringBuilder_init_$Init$(capacity, $this) {
  StringBuilder_init_$Init$_0($this);
  return $this;
}
function StringBuilder_init_$Create$(capacity) {
  return StringBuilder_init_$Init$(capacity, objectCreate(protoOf(StringBuilder)));
}
function StringBuilder_init_$Init$_0($this) {
  StringBuilder.call($this, '');
  return $this;
}
function StringBuilder_init_$Create$_0() {
  return StringBuilder_init_$Init$_0(objectCreate(protoOf(StringBuilder)));
}
function StringBuilder(content) {
  this.p5_1 = content;
}
protoOf(StringBuilder).a = function () {
  // Inline function 'kotlin.js.asDynamic' call
  return this.p5_1.length;
};
protoOf(StringBuilder).b = function (index) {
  // Inline function 'kotlin.text.getOrElse' call
  var this_0 = this.p5_1;
  var tmp;
  if (0 <= index ? index <= (charSequenceLength(this_0) - 1 | 0) : false) {
    tmp = charSequenceGet(this_0, index);
  } else {
    throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', length: ' + this.a() + '}');
  }
  return tmp;
};
protoOf(StringBuilder).c = function (startIndex, endIndex) {
  return substring(this.p5_1, startIndex, endIndex);
};
protoOf(StringBuilder).s5 = function (value) {
  this.p5_1 = this.p5_1 + toString(value);
  return this;
};
protoOf(StringBuilder).h = function (value) {
  this.p5_1 = this.p5_1 + toString_0(value);
  return this;
};
protoOf(StringBuilder).q5 = function (value) {
  this.p5_1 = this.p5_1 + toString_0(value);
  return this;
};
protoOf(StringBuilder).r5 = function (value) {
  var tmp = this;
  var tmp_0 = this.p5_1;
  tmp.p5_1 = tmp_0 + (value == null ? 'null' : value);
  return this;
};
protoOf(StringBuilder).toString = function () {
  return this.p5_1;
};
function uppercaseChar(_this__u8e3s4) {
  // Inline function 'kotlin.text.uppercase' call
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  var uppercase = toString(_this__u8e3s4).toUpperCase();
  return uppercase.length > 1 ? _this__u8e3s4 : charCodeAt(uppercase, 0);
}
function isWhitespace(_this__u8e3s4) {
  return isWhitespaceImpl(_this__u8e3s4);
}
function checkRadix(radix) {
  if (!(2 <= radix ? radix <= 36 : false)) {
    throw IllegalArgumentException_init_$Create$_0('radix ' + radix + ' was not in valid range 2..36');
  }
  return radix;
}
function toDoubleOrNull(_this__u8e3s4) {
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.takeIf' call
  var this_0 = +_this__u8e3s4;
  var tmp;
  if (!(isNaN_0(this_0) && !isNaN_1(_this__u8e3s4) || (this_0 === 0.0 && isBlank(_this__u8e3s4)))) {
    tmp = this_0;
  } else {
    tmp = null;
  }
  return tmp;
}
function isNaN_1(_this__u8e3s4) {
  // Inline function 'kotlin.text.lowercase' call
  // Inline function 'kotlin.js.asDynamic' call
  switch (_this__u8e3s4.toLowerCase()) {
    case 'nan':
    case '+nan':
    case '-nan':
      return true;
    default:
      return false;
  }
}
function digitOf(char, radix) {
  // Inline function 'kotlin.let' call
  var it = Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(48)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(57)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(48)) : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(90)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(97)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(122)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(97)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(128)) < 0 ? -1 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65313)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65338)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65313)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65345)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65370)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65345)) + 10 | 0 : digitToIntImpl(char);
  return it >= radix ? -1 : it;
}
function toDouble(_this__u8e3s4) {
  // Inline function 'kotlin.js.asDynamic' call
  // Inline function 'kotlin.js.unsafeCast' call
  // Inline function 'kotlin.also' call
  var this_0 = +_this__u8e3s4;
  if (isNaN_0(this_0) && !isNaN_1(_this__u8e3s4) || (this_0 === 0.0 && isBlank(_this__u8e3s4))) {
    numberFormatError(_this__u8e3s4);
  }
  return this_0;
}
function Regex_init_$Init$(pattern, $this) {
  Regex.call($this, pattern, emptySet());
  return $this;
}
function Regex_init_$Create$(pattern) {
  return Regex_init_$Init$(pattern, objectCreate(protoOf(Regex)));
}
function Companion_3() {
  Companion_instance_3 = this;
  this.b7_1 = new RegExp('[\\\\^$*+?.()|[\\]{}]', 'g');
  this.c7_1 = new RegExp('[\\\\$]', 'g');
  this.d7_1 = new RegExp('\\$', 'g');
}
protoOf(Companion_3).e7 = function (literal) {
  // Inline function 'kotlin.text.nativeReplace' call
  var pattern = this.b7_1;
  // Inline function 'kotlin.js.asDynamic' call
  return literal.replace(pattern, '\\$&');
};
var Companion_instance_3;
function Companion_getInstance_3() {
  if (Companion_instance_3 == null)
    new Companion_3();
  return Companion_instance_3;
}
function Regex$findAll$lambda(this$0, $input, $startIndex) {
  return function () {
    return this$0.k7($input, $startIndex);
  };
}
function Regex$findAll$lambda_0(match) {
  return match.k();
}
function Regex(pattern, options) {
  Companion_getInstance_3();
  this.f7_1 = pattern;
  this.g7_1 = toSet(options);
  this.h7_1 = new RegExp(pattern, toFlags(options, 'gu'));
  this.i7_1 = null;
  this.j7_1 = null;
}
protoOf(Regex).k7 = function (input, startIndex) {
  if (startIndex < 0 || startIndex > charSequenceLength(input)) {
    throw IndexOutOfBoundsException_init_$Create$_0('Start index out of bounds: ' + startIndex + ', input length: ' + charSequenceLength(input));
  }
  return findNext(this.h7_1, toString_1(input), startIndex, this.h7_1);
};
protoOf(Regex).l7 = function (input, startIndex) {
  if (startIndex < 0 || startIndex > charSequenceLength(input)) {
    throw IndexOutOfBoundsException_init_$Create$_0('Start index out of bounds: ' + startIndex + ', input length: ' + charSequenceLength(input));
  }
  var tmp = Regex$findAll$lambda(this, input, startIndex);
  return generateSequence_0(tmp, Regex$findAll$lambda_0);
};
protoOf(Regex).m7 = function (input, startIndex, $super) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  return $super === VOID ? this.l7(input, startIndex) : $super.l7.call(this, input, startIndex);
};
protoOf(Regex).n7 = function (input, limit) {
  requireNonNegativeLimit(limit);
  // Inline function 'kotlin.let' call
  var it = this.m7(input);
  var matches = limit === 0 ? it : take_0(it, limit - 1 | 0);
  // Inline function 'kotlin.collections.mutableListOf' call
  var result = ArrayList_init_$Create$();
  var lastStart = 0;
  var _iterator__ex2g4s = matches.i();
  while (_iterator__ex2g4s.j()) {
    var match = _iterator__ex2g4s.k();
    result.g(toString_1(charSequenceSubSequence(input, lastStart, match.o7().s7())));
    lastStart = match.o7().t7() + 1 | 0;
  }
  result.g(toString_1(charSequenceSubSequence(input, lastStart, charSequenceLength(input))));
  return result;
};
protoOf(Regex).toString = function () {
  return this.h7_1.toString();
};
function toFlags(_this__u8e3s4, prepend) {
  return joinToString_0(_this__u8e3s4, '', prepend, VOID, VOID, VOID, toFlags$lambda);
}
function findNext(_this__u8e3s4, input, from, nextPattern) {
  _this__u8e3s4.lastIndex = from;
  var match = _this__u8e3s4.exec(input);
  if (match == null)
    return null;
  var range = numberRangeToNumber(match.index, _this__u8e3s4.lastIndex - 1 | 0);
  return new findNext$1(range, match, nextPattern, input);
}
function MatchGroup(value) {
  this.u7_1 = value;
}
protoOf(MatchGroup).toString = function () {
  return 'MatchGroup(value=' + this.u7_1 + ')';
};
protoOf(MatchGroup).hashCode = function () {
  return getStringHashCode(this.u7_1);
};
protoOf(MatchGroup).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof MatchGroup))
    return false;
  if (!(this.u7_1 === other.u7_1))
    return false;
  return true;
};
function toFlags$lambda(it) {
  return it.x7_1;
}
function findNext$o$groups$o$iterator$lambda(this$0) {
  return function (it) {
    return this$0.q(it);
  };
}
function advanceToNextCharacter($this, index) {
  if (index < get_lastIndex_1($this.g8_1)) {
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var code1 = $this.g8_1.charCodeAt(index);
    if (55296 <= code1 ? code1 <= 56319 : false) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var code2 = $this.g8_1.charCodeAt(index + 1 | 0);
      if (56320 <= code2 ? code2 <= 57343 : false) {
        return index + 2 | 0;
      }
    }
  }
  return index + 1 | 0;
}
function findNext$1$groups$1($match, this$0) {
  this.y7_1 = $match;
  this.z7_1 = this$0;
  AbstractCollection.call(this);
}
protoOf(findNext$1$groups$1).l = function () {
  return this.y7_1.length;
};
protoOf(findNext$1$groups$1).i = function () {
  var tmp = asSequence(get_indices(this));
  return map(tmp, findNext$o$groups$o$iterator$lambda(this)).i();
};
protoOf(findNext$1$groups$1).q = function (index) {
  // Inline function 'kotlin.js.get' call
  // Inline function 'kotlin.js.asDynamic' call
  var tmp0_safe_receiver = this.y7_1[index];
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp = new MatchGroup(tmp0_safe_receiver);
  }
  return tmp;
};
function findNext$1($range, $match, $nextPattern, $input) {
  this.d8_1 = $range;
  this.e8_1 = $match;
  this.f8_1 = $nextPattern;
  this.g8_1 = $input;
  this.a8_1 = $range;
  var tmp = this;
  tmp.b8_1 = new findNext$1$groups$1($match, this);
  this.c8_1 = null;
}
protoOf(findNext$1).o7 = function () {
  return this.a8_1;
};
protoOf(findNext$1).k = function () {
  return findNext(this.f8_1, this.g8_1, this.d8_1.r() ? advanceToNextCharacter(this, this.d8_1.s7()) : this.d8_1.t7() + 1 | 0, this.f8_1);
};
var STRING_CASE_INSENSITIVE_ORDER;
function substring(_this__u8e3s4, startIndex, endIndex) {
  _init_properties_stringJs_kt__bg7zye();
  // Inline function 'kotlin.js.asDynamic' call
  return _this__u8e3s4.substring(startIndex, endIndex);
}
function compareTo_0(_this__u8e3s4, other, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  _init_properties_stringJs_kt__bg7zye();
  if (ignoreCase) {
    var n1 = _this__u8e3s4.length;
    var n2 = other.length;
    // Inline function 'kotlin.comparisons.minOf' call
    var min = Math.min(n1, n2);
    if (min === 0)
      return n1 - n2 | 0;
    var inductionVariable = 0;
    if (inductionVariable < min)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var thisChar = charCodeAt(_this__u8e3s4, index);
        var otherChar = charCodeAt(other, index);
        if (!(thisChar === otherChar)) {
          thisChar = uppercaseChar(thisChar);
          otherChar = uppercaseChar(otherChar);
          if (!(thisChar === otherChar)) {
            // Inline function 'kotlin.text.lowercaseChar' call
            // Inline function 'kotlin.text.lowercase' call
            var this_0 = thisChar;
            // Inline function 'kotlin.js.asDynamic' call
            // Inline function 'kotlin.js.unsafeCast' call
            var tmp$ret$3 = toString(this_0).toLowerCase();
            thisChar = charCodeAt(tmp$ret$3, 0);
            // Inline function 'kotlin.text.lowercaseChar' call
            // Inline function 'kotlin.text.lowercase' call
            var this_1 = otherChar;
            // Inline function 'kotlin.js.asDynamic' call
            // Inline function 'kotlin.js.unsafeCast' call
            var tmp$ret$7 = toString(this_1).toLowerCase();
            otherChar = charCodeAt(tmp$ret$7, 0);
            if (!(thisChar === otherChar)) {
              return Char__compareTo_impl_ypi4mb(thisChar, otherChar);
            }
          }
        }
      }
       while (inductionVariable < min);
    return n1 - n2 | 0;
  } else {
    return compareTo(_this__u8e3s4, other);
  }
}
function sam$kotlin_Comparator$0(function_0) {
  this.h8_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0).i8 = function (a, b) {
  return this.h8_1(a, b);
};
protoOf(sam$kotlin_Comparator$0).compare = function (a, b) {
  return this.i8(a, b);
};
protoOf(sam$kotlin_Comparator$0).r1 = function () {
  return this.h8_1;
};
protoOf(sam$kotlin_Comparator$0).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.r1(), other.r1());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0).hashCode = function () {
  return hashCode_0(this.r1());
};
function STRING_CASE_INSENSITIVE_ORDER$lambda(a, b) {
  _init_properties_stringJs_kt__bg7zye();
  return compareTo_0(a, b, true);
}
var properties_initialized_stringJs_kt_nta8o4;
function _init_properties_stringJs_kt__bg7zye() {
  if (!properties_initialized_stringJs_kt_nta8o4) {
    properties_initialized_stringJs_kt_nta8o4 = true;
    var tmp = STRING_CASE_INSENSITIVE_ORDER$lambda;
    STRING_CASE_INSENSITIVE_ORDER = new sam$kotlin_Comparator$0(tmp);
  }
}
function endsWith(_this__u8e3s4, suffix, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  if (!ignoreCase) {
    // Inline function 'kotlin.text.nativeEndsWith' call
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.endsWith(suffix);
  } else
    return regionMatches(_this__u8e3s4, _this__u8e3s4.length - suffix.length | 0, suffix, 0, suffix.length, ignoreCase);
}
function regionMatches(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  return regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase);
}
function replace(_this__u8e3s4, oldChar, newChar, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp2 = new RegExp(Companion_getInstance_3().e7(toString(oldChar)), ignoreCase ? 'gui' : 'gu');
  // Inline function 'kotlin.text.nativeReplace' call
  var replacement = toString(newChar);
  // Inline function 'kotlin.js.asDynamic' call
  return _this__u8e3s4.replace(tmp2, replacement);
}
function AbstractCollection$toString$lambda(this$0) {
  return function (it) {
    return it === this$0 ? '(this Collection)' : toString_0(it);
  };
}
function AbstractCollection() {
}
protoOf(AbstractCollection).z = function (element) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.any' call
    var tmp;
    if (isInterface(this, Collection)) {
      tmp = this.r();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = false;
      break $l$block_0;
    }
    var _iterator__ex2g4s = this.i();
    while (_iterator__ex2g4s.j()) {
      var element_0 = _iterator__ex2g4s.k();
      if (equals(element_0, element)) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
    }
    tmp$ret$0 = false;
  }
  return tmp$ret$0;
};
protoOf(AbstractCollection).b1 = function (elements) {
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(elements, Collection)) {
      tmp = elements.r();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var _iterator__ex2g4s = elements.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      if (!this.z(element)) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
    }
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
};
protoOf(AbstractCollection).r = function () {
  return this.l() === 0;
};
protoOf(AbstractCollection).toString = function () {
  return joinToString_0(this, ', ', '[', ']', VOID, VOID, AbstractCollection$toString$lambda(this));
};
protoOf(AbstractCollection).toArray = function () {
  return collectionToArray(this);
};
function tryToComputeNext($this) {
  $this.j8_1 = 3;
  $this.l8();
  return $this.j8_1 === 1;
}
function AbstractIterator() {
  this.j8_1 = 0;
  this.k8_1 = null;
}
protoOf(AbstractIterator).j = function () {
  var tmp;
  switch (this.j8_1) {
    case 2:
      tmp = false;
      break;
    case 1:
      tmp = true;
      break;
    case 0:
      tmp = tryToComputeNext(this);
      break;
    default:
      throw IllegalArgumentException_init_$Create$_0('hasNext called when the iterator is in the FAILED state.');
  }
  return tmp;
};
protoOf(AbstractIterator).k = function () {
  if (this.j8_1 === 1) {
    this.j8_1 = 0;
    var tmp = this.k8_1;
    return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
  }
  if (this.j8_1 === 2 || !tryToComputeNext(this)) {
    throw NoSuchElementException_init_$Create$();
  }
  this.j8_1 = 0;
  var tmp_0 = this.k8_1;
  return (tmp_0 == null ? true : !(tmp_0 == null)) ? tmp_0 : THROW_CCE();
};
protoOf(AbstractIterator).m8 = function (value) {
  this.k8_1 = value;
  this.j8_1 = 1;
};
protoOf(AbstractIterator).n8 = function () {
  this.j8_1 = 2;
};
function IteratorImpl_0($outer) {
  this.p8_1 = $outer;
  this.o8_1 = 0;
}
protoOf(IteratorImpl_0).j = function () {
  return this.o8_1 < this.p8_1.l();
};
protoOf(IteratorImpl_0).k = function () {
  if (!this.j())
    throw NoSuchElementException_init_$Create$();
  var _unary__edvuaz = this.o8_1;
  this.o8_1 = _unary__edvuaz + 1 | 0;
  return this.p8_1.q(_unary__edvuaz);
};
function ListIteratorImpl_0($outer, index) {
  this.s8_1 = $outer;
  IteratorImpl_0.call(this, $outer);
  Companion_instance_4.p2(index, this.s8_1.l());
  this.o8_1 = index;
}
protoOf(ListIteratorImpl_0).q2 = function () {
  return this.o8_1 > 0;
};
protoOf(ListIteratorImpl_0).r2 = function () {
  return this.o8_1;
};
protoOf(ListIteratorImpl_0).s2 = function () {
  if (!this.q2())
    throw NoSuchElementException_init_$Create$();
  this.o8_1 = this.o8_1 - 1 | 0;
  return this.s8_1.q(this.o8_1);
};
protoOf(ListIteratorImpl_0).t2 = function () {
  return this.o8_1 - 1 | 0;
};
function Companion_4() {
  this.z1_1 = 2147483639;
}
protoOf(Companion_4).k3 = function (index, size) {
  if (index < 0 || index >= size) {
    throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
  }
};
protoOf(Companion_4).p2 = function (index, size) {
  if (index < 0 || index > size) {
    throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
  }
};
protoOf(Companion_4).a2 = function (fromIndex, toIndex, size) {
  if (fromIndex < 0 || toIndex > size) {
    throw IndexOutOfBoundsException_init_$Create$_0('fromIndex: ' + fromIndex + ', toIndex: ' + toIndex + ', size: ' + size);
  }
  if (fromIndex > toIndex) {
    throw IllegalArgumentException_init_$Create$_0('fromIndex: ' + fromIndex + ' > toIndex: ' + toIndex);
  }
};
protoOf(Companion_4).u4 = function (oldCapacity, minCapacity) {
  var newCapacity = oldCapacity + (oldCapacity >> 1) | 0;
  if ((newCapacity - minCapacity | 0) < 0)
    newCapacity = minCapacity;
  if ((newCapacity - 2147483639 | 0) > 0)
    newCapacity = minCapacity > 2147483639 ? 2147483647 : 2147483639;
  return newCapacity;
};
protoOf(Companion_4).y2 = function (c) {
  var hashCode = 1;
  var _iterator__ex2g4s = c.i();
  while (_iterator__ex2g4s.j()) {
    var e = _iterator__ex2g4s.k();
    var tmp = imul_0(31, hashCode);
    var tmp1_elvis_lhs = e == null ? null : hashCode_0(e);
    hashCode = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
  }
  return hashCode;
};
protoOf(Companion_4).x2 = function (c, other) {
  if (!(c.l() === other.l()))
    return false;
  var otherIterator = other.i();
  var _iterator__ex2g4s = c.i();
  while (_iterator__ex2g4s.j()) {
    var elem = _iterator__ex2g4s.k();
    var elemOther = otherIterator.k();
    if (!equals(elem, elemOther)) {
      return false;
    }
  }
  return true;
};
var Companion_instance_4;
function Companion_getInstance_4() {
  return Companion_instance_4;
}
function AbstractList() {
  AbstractCollection.call(this);
}
protoOf(AbstractList).i = function () {
  return new IteratorImpl_0(this);
};
protoOf(AbstractList).a1 = function (element) {
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.collections.indexOfFirst' call
    var index = 0;
    var _iterator__ex2g4s = this.i();
    while (_iterator__ex2g4s.j()) {
      var item = _iterator__ex2g4s.k();
      if (equals(item, element)) {
        tmp$ret$1 = index;
        break $l$block;
      }
      index = index + 1 | 0;
    }
    tmp$ret$1 = -1;
  }
  return tmp$ret$1;
};
protoOf(AbstractList).s = function (index) {
  return new ListIteratorImpl_0(this, index);
};
protoOf(AbstractList).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtList) : false))
    return false;
  return Companion_instance_4.x2(this, other);
};
protoOf(AbstractList).hashCode = function () {
  return Companion_instance_4.y2(this);
};
function toString_2($this, entry) {
  return toString_3($this, entry.c1()) + '=' + toString_3($this, entry.d1());
}
function toString_3($this, o) {
  return o === $this ? '(this Map)' : toString_0(o);
}
function implFindEntry($this, key) {
  var tmp0 = $this.g1();
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      if (equals(element.c1(), key)) {
        tmp$ret$1 = element;
        break $l$block;
      }
    }
    tmp$ret$1 = null;
  }
  return tmp$ret$1;
}
function Companion_5() {
}
var Companion_instance_5;
function Companion_getInstance_5() {
  return Companion_instance_5;
}
function AbstractMap$toString$lambda(this$0) {
  return function (it) {
    return toString_2(this$0, it);
  };
}
function AbstractMap() {
  this.e3_1 = null;
  this.f3_1 = null;
}
protoOf(AbstractMap).e1 = function (key) {
  return !(implFindEntry(this, key) == null);
};
protoOf(AbstractMap).g3 = function (entry) {
  if (!(!(entry == null) ? isInterface(entry, Entry) : false))
    return false;
  var key = entry.c1();
  var value = entry.d1();
  // Inline function 'kotlin.collections.get' call
  var ourValue = (isInterface(this, KtMap) ? this : THROW_CCE()).f1(key);
  if (!equals(value, ourValue)) {
    return false;
  }
  var tmp;
  if (ourValue == null) {
    // Inline function 'kotlin.collections.containsKey' call
    tmp = !(isInterface(this, KtMap) ? this : THROW_CCE()).e1(key);
  } else {
    tmp = false;
  }
  if (tmp) {
    return false;
  }
  return true;
};
protoOf(AbstractMap).equals = function (other) {
  if (other === this)
    return true;
  if (!(!(other == null) ? isInterface(other, KtMap) : false))
    return false;
  if (!(this.l() === other.l()))
    return false;
  var tmp0 = other.g1();
  var tmp$ret$0;
  $l$block_0: {
    // Inline function 'kotlin.collections.all' call
    var tmp;
    if (isInterface(tmp0, Collection)) {
      tmp = tmp0.r();
    } else {
      tmp = false;
    }
    if (tmp) {
      tmp$ret$0 = true;
      break $l$block_0;
    }
    var _iterator__ex2g4s = tmp0.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      if (!this.g3(element)) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
    }
    tmp$ret$0 = true;
  }
  return tmp$ret$0;
};
protoOf(AbstractMap).f1 = function (key) {
  var tmp0_safe_receiver = implFindEntry(this, key);
  return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.d1();
};
protoOf(AbstractMap).hashCode = function () {
  return hashCode_0(this.g1());
};
protoOf(AbstractMap).r = function () {
  return this.l() === 0;
};
protoOf(AbstractMap).l = function () {
  return this.g1().l();
};
protoOf(AbstractMap).toString = function () {
  var tmp = this.g1();
  return joinToString_0(tmp, ', ', '{', '}', VOID, VOID, AbstractMap$toString$lambda(this));
};
function Companion_6() {
}
protoOf(Companion_6).i3 = function (c) {
  var hashCode = 0;
  var _iterator__ex2g4s = c.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    var tmp = hashCode;
    var tmp1_elvis_lhs = element == null ? null : hashCode_0(element);
    hashCode = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
  }
  return hashCode;
};
protoOf(Companion_6).h3 = function (c, other) {
  if (!(c.l() === other.l()))
    return false;
  return c.b1(other);
};
var Companion_instance_6;
function Companion_getInstance_6() {
  return Companion_instance_6;
}
function ArrayDeque_init_$Init$($this) {
  AbstractMutableList.call($this);
  ArrayDeque.call($this);
  $this.v8_1 = Companion_getInstance_7().x8_1;
  return $this;
}
function ArrayDeque_init_$Create$() {
  return ArrayDeque_init_$Init$(objectCreate(protoOf(ArrayDeque)));
}
function ArrayDeque_init_$Init$_0(elements, $this) {
  AbstractMutableList.call($this);
  ArrayDeque.call($this);
  var tmp = $this;
  // Inline function 'kotlin.collections.toTypedArray' call
  tmp.v8_1 = copyToArray(elements);
  $this.w8_1 = $this.v8_1.length;
  // Inline function 'kotlin.collections.isEmpty' call
  if ($this.v8_1.length === 0)
    $this.v8_1 = Companion_getInstance_7().x8_1;
  return $this;
}
function ArrayDeque_init_$Create$_0(elements) {
  return ArrayDeque_init_$Init$_0(elements, objectCreate(protoOf(ArrayDeque)));
}
function ensureCapacity_0($this, minCapacity) {
  if (minCapacity < 0)
    throw IllegalStateException_init_$Create$_0('Deque is too big.');
  if (minCapacity <= $this.v8_1.length)
    return Unit_instance;
  if ($this.v8_1 === Companion_getInstance_7().x8_1) {
    var tmp = $this;
    // Inline function 'kotlin.arrayOfNulls' call
    var size = coerceAtLeast_0(minCapacity, 10);
    tmp.v8_1 = Array(size);
    return Unit_instance;
  }
  var newCapacity = Companion_instance_4.u4($this.v8_1.length, minCapacity);
  copyElements($this, newCapacity);
}
function copyElements($this, newCapacity) {
  // Inline function 'kotlin.arrayOfNulls' call
  var newElements = Array(newCapacity);
  var tmp0 = $this.v8_1;
  var tmp6 = $this.u8_1;
  // Inline function 'kotlin.collections.copyInto' call
  var endIndex = $this.v8_1.length;
  arrayCopy(tmp0, newElements, 0, tmp6, endIndex);
  var tmp0_0 = $this.v8_1;
  var tmp4 = $this.v8_1.length - $this.u8_1 | 0;
  // Inline function 'kotlin.collections.copyInto' call
  var endIndex_0 = $this.u8_1;
  arrayCopy(tmp0_0, newElements, tmp4, 0, endIndex_0);
  $this.u8_1 = 0;
  $this.v8_1 = newElements;
}
function positiveMod($this, index) {
  return index >= $this.v8_1.length ? index - $this.v8_1.length | 0 : index;
}
function negativeMod($this, index) {
  return index < 0 ? index + $this.v8_1.length | 0 : index;
}
function incremented($this, index) {
  return index === get_lastIndex($this.v8_1) ? 0 : index + 1 | 0;
}
function decremented($this, index) {
  return index === 0 ? get_lastIndex($this.v8_1) : index - 1 | 0;
}
function copyCollectionElements($this, internalIndex, elements) {
  var iterator = elements.i();
  var inductionVariable = internalIndex;
  var last = $this.v8_1.length;
  if (inductionVariable < last)
    $l$loop: do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (!iterator.j())
        break $l$loop;
      $this.v8_1[index] = iterator.k();
    }
     while (inductionVariable < last);
  var inductionVariable_0 = 0;
  var last_0 = $this.u8_1;
  if (inductionVariable_0 < last_0)
    $l$loop_0: do {
      var index_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      if (!iterator.j())
        break $l$loop_0;
      $this.v8_1[index_0] = iterator.k();
    }
     while (inductionVariable_0 < last_0);
  $this.w8_1 = $this.w8_1 + elements.l() | 0;
}
function removeRangeShiftPreceding($this, fromIndex, toIndex) {
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var index = fromIndex - 1 | 0;
  var copyFromIndex = positiveMod($this, $this.u8_1 + index | 0);
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var index_0 = toIndex - 1 | 0;
  var copyToIndex = positiveMod($this, $this.u8_1 + index_0 | 0);
  var copyCount = fromIndex;
  while (copyCount > 0) {
    var tmp0 = copyCount;
    var tmp2 = copyFromIndex + 1 | 0;
    // Inline function 'kotlin.comparisons.minOf' call
    var c = copyToIndex + 1 | 0;
    var segmentLength = Math.min(tmp0, tmp2, c);
    var tmp0_0 = $this.v8_1;
    var tmp2_0 = $this.v8_1;
    var tmp4 = (copyToIndex - segmentLength | 0) + 1 | 0;
    var tmp6 = (copyFromIndex - segmentLength | 0) + 1 | 0;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = copyFromIndex + 1 | 0;
    arrayCopy(tmp0_0, tmp2_0, tmp4, tmp6, endIndex);
    copyFromIndex = negativeMod($this, copyFromIndex - segmentLength | 0);
    copyToIndex = negativeMod($this, copyToIndex - segmentLength | 0);
    copyCount = copyCount - segmentLength | 0;
  }
}
function removeRangeShiftSucceeding($this, fromIndex, toIndex) {
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var copyFromIndex = positiveMod($this, $this.u8_1 + toIndex | 0);
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var copyToIndex = positiveMod($this, $this.u8_1 + fromIndex | 0);
  var copyCount = $this.w8_1 - toIndex | 0;
  while (copyCount > 0) {
    var tmp0 = copyCount;
    var tmp2 = $this.v8_1.length - copyFromIndex | 0;
    // Inline function 'kotlin.comparisons.minOf' call
    var c = $this.v8_1.length - copyToIndex | 0;
    var segmentLength = Math.min(tmp0, tmp2, c);
    var tmp0_0 = $this.v8_1;
    var tmp2_0 = $this.v8_1;
    var tmp4 = copyToIndex;
    var tmp6 = copyFromIndex;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = copyFromIndex + segmentLength | 0;
    arrayCopy(tmp0_0, tmp2_0, tmp4, tmp6, endIndex);
    copyFromIndex = positiveMod($this, copyFromIndex + segmentLength | 0);
    copyToIndex = positiveMod($this, copyToIndex + segmentLength | 0);
    copyCount = copyCount - segmentLength | 0;
  }
}
function nullifyNonEmpty($this, internalFromIndex, internalToIndex) {
  if (internalFromIndex < internalToIndex) {
    fill_0($this.v8_1, null, internalFromIndex, internalToIndex);
  } else {
    fill_0($this.v8_1, null, internalFromIndex, $this.v8_1.length);
    fill_0($this.v8_1, null, 0, internalToIndex);
  }
}
function registerModification_0($this) {
  $this.j2_1 = $this.j2_1 + 1 | 0;
}
function Companion_7() {
  Companion_instance_7 = this;
  var tmp = this;
  // Inline function 'kotlin.emptyArray' call
  tmp.x8_1 = [];
  this.y8_1 = 10;
}
var Companion_instance_7;
function Companion_getInstance_7() {
  if (Companion_instance_7 == null)
    new Companion_7();
  return Companion_instance_7;
}
protoOf(ArrayDeque).l = function () {
  return this.w8_1;
};
protoOf(ArrayDeque).r = function () {
  return this.w8_1 === 0;
};
protoOf(ArrayDeque).z8 = function (element) {
  registerModification_0(this);
  ensureCapacity_0(this, this.w8_1 + 1 | 0);
  this.u8_1 = decremented(this, this.u8_1);
  this.v8_1[this.u8_1] = element;
  this.w8_1 = this.w8_1 + 1 | 0;
};
protoOf(ArrayDeque).a9 = function (element) {
  registerModification_0(this);
  ensureCapacity_0(this, this.w8_1 + 1 | 0);
  var tmp = this.v8_1;
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var index = this.w8_1;
  tmp[positiveMod(this, this.u8_1 + index | 0)] = element;
  this.w8_1 = this.w8_1 + 1 | 0;
};
protoOf(ArrayDeque).b9 = function () {
  if (this.r())
    throw NoSuchElementException_init_$Create$_0('ArrayDeque is empty.');
  registerModification_0(this);
  // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
  var internalIndex = this.u8_1;
  var tmp = this.v8_1[internalIndex];
  var element = (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
  this.v8_1[this.u8_1] = null;
  this.u8_1 = incremented(this, this.u8_1);
  this.w8_1 = this.w8_1 - 1 | 0;
  return element;
};
protoOf(ArrayDeque).c9 = function () {
  if (this.r())
    throw NoSuchElementException_init_$Create$_0('ArrayDeque is empty.');
  registerModification_0(this);
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var index = get_lastIndex_0(this);
  var internalLastIndex = positiveMod(this, this.u8_1 + index | 0);
  // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
  var tmp = this.v8_1[internalLastIndex];
  var element = (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
  this.v8_1[internalLastIndex] = null;
  this.w8_1 = this.w8_1 - 1 | 0;
  return element;
};
protoOf(ArrayDeque).g = function (element) {
  this.a9(element);
  return true;
};
protoOf(ArrayDeque).u2 = function (index, element) {
  Companion_instance_4.p2(index, this.w8_1);
  if (index === this.w8_1) {
    this.a9(element);
    return Unit_instance;
  } else if (index === 0) {
    this.z8(element);
    return Unit_instance;
  }
  registerModification_0(this);
  ensureCapacity_0(this, this.w8_1 + 1 | 0);
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var internalIndex = positiveMod(this, this.u8_1 + index | 0);
  if (index < (this.w8_1 + 1 | 0) >> 1) {
    var decrementedInternalIndex = decremented(this, internalIndex);
    var decrementedHead = decremented(this, this.u8_1);
    if (decrementedInternalIndex >= this.u8_1) {
      this.v8_1[decrementedHead] = this.v8_1[this.u8_1];
      var tmp0 = this.v8_1;
      var tmp2 = this.v8_1;
      var tmp4 = this.u8_1;
      var tmp6 = this.u8_1 + 1 | 0;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex = decrementedInternalIndex + 1 | 0;
      arrayCopy(tmp0, tmp2, tmp4, tmp6, endIndex);
    } else {
      var tmp0_0 = this.v8_1;
      var tmp2_0 = this.v8_1;
      var tmp4_0 = this.u8_1 - 1 | 0;
      var tmp6_0 = this.u8_1;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex_0 = this.v8_1.length;
      arrayCopy(tmp0_0, tmp2_0, tmp4_0, tmp6_0, endIndex_0);
      this.v8_1[this.v8_1.length - 1 | 0] = this.v8_1[0];
      var tmp0_1 = this.v8_1;
      var tmp2_1 = this.v8_1;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex_1 = decrementedInternalIndex + 1 | 0;
      arrayCopy(tmp0_1, tmp2_1, 0, 1, endIndex_1);
    }
    this.v8_1[decrementedInternalIndex] = element;
    this.u8_1 = decrementedHead;
  } else {
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var index_0 = this.w8_1;
    var tail = positiveMod(this, this.u8_1 + index_0 | 0);
    if (internalIndex < tail) {
      var tmp0_2 = this.v8_1;
      var tmp2_2 = this.v8_1;
      // Inline function 'kotlin.collections.copyInto' call
      var destinationOffset = internalIndex + 1 | 0;
      arrayCopy(tmp0_2, tmp2_2, destinationOffset, internalIndex, tail);
    } else {
      var tmp0_3 = this.v8_1;
      // Inline function 'kotlin.collections.copyInto' call
      var destination = this.v8_1;
      arrayCopy(tmp0_3, destination, 1, 0, tail);
      this.v8_1[0] = this.v8_1[this.v8_1.length - 1 | 0];
      var tmp0_4 = this.v8_1;
      var tmp2_3 = this.v8_1;
      var tmp4_1 = internalIndex + 1 | 0;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex_2 = this.v8_1.length - 1 | 0;
      arrayCopy(tmp0_4, tmp2_3, tmp4_1, internalIndex, endIndex_2);
    }
    this.v8_1[internalIndex] = element;
  }
  this.w8_1 = this.w8_1 + 1 | 0;
};
protoOf(ArrayDeque).p = function (elements) {
  if (elements.r())
    return false;
  registerModification_0(this);
  ensureCapacity_0(this, this.w8_1 + elements.l() | 0);
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var index = this.w8_1;
  var tmp$ret$0 = positiveMod(this, this.u8_1 + index | 0);
  copyCollectionElements(this, tmp$ret$0, elements);
  return true;
};
protoOf(ArrayDeque).q = function (index) {
  Companion_instance_4.k3(index, this.w8_1);
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
  var internalIndex = positiveMod(this, this.u8_1 + index | 0);
  var tmp = this.v8_1[internalIndex];
  return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
};
protoOf(ArrayDeque).b2 = function (index, element) {
  Companion_instance_4.k3(index, this.w8_1);
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var internalIndex = positiveMod(this, this.u8_1 + index | 0);
  // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
  var tmp = this.v8_1[internalIndex];
  var oldElement = (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
  this.v8_1[internalIndex] = element;
  return oldElement;
};
protoOf(ArrayDeque).z = function (element) {
  return !(this.a1(element) === -1);
};
protoOf(ArrayDeque).a1 = function (element) {
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var index = this.w8_1;
  var tail = positiveMod(this, this.u8_1 + index | 0);
  if (this.u8_1 < tail) {
    var inductionVariable = this.u8_1;
    if (inductionVariable < tail)
      do {
        var index_0 = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (equals(element, this.v8_1[index_0]))
          return index_0 - this.u8_1 | 0;
      }
       while (inductionVariable < tail);
  } else if (this.u8_1 >= tail) {
    var inductionVariable_0 = this.u8_1;
    var last = this.v8_1.length;
    if (inductionVariable_0 < last)
      do {
        var index_1 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (equals(element, this.v8_1[index_1]))
          return index_1 - this.u8_1 | 0;
      }
       while (inductionVariable_0 < last);
    var inductionVariable_1 = 0;
    if (inductionVariable_1 < tail)
      do {
        var index_2 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        if (equals(element, this.v8_1[index_2]))
          return (index_2 + this.v8_1.length | 0) - this.u8_1 | 0;
      }
       while (inductionVariable_1 < tail);
  }
  return -1;
};
protoOf(ArrayDeque).d2 = function (element) {
  var index = this.a1(element);
  if (index === -1)
    return false;
  this.k2(index);
  return true;
};
protoOf(ArrayDeque).k2 = function (index) {
  Companion_instance_4.k3(index, this.w8_1);
  if (index === get_lastIndex_0(this)) {
    return this.c9();
  } else if (index === 0) {
    return this.b9();
  }
  registerModification_0(this);
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var internalIndex = positiveMod(this, this.u8_1 + index | 0);
  // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
  var tmp = this.v8_1[internalIndex];
  var element = (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
  if (index < this.w8_1 >> 1) {
    if (internalIndex >= this.u8_1) {
      var tmp0 = this.v8_1;
      var tmp2 = this.v8_1;
      var tmp4 = this.u8_1 + 1 | 0;
      // Inline function 'kotlin.collections.copyInto' call
      var startIndex = this.u8_1;
      arrayCopy(tmp0, tmp2, tmp4, startIndex, internalIndex);
    } else {
      var tmp0_0 = this.v8_1;
      // Inline function 'kotlin.collections.copyInto' call
      var destination = this.v8_1;
      arrayCopy(tmp0_0, destination, 1, 0, internalIndex);
      this.v8_1[0] = this.v8_1[this.v8_1.length - 1 | 0];
      var tmp0_1 = this.v8_1;
      var tmp2_0 = this.v8_1;
      var tmp4_0 = this.u8_1 + 1 | 0;
      var tmp6 = this.u8_1;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex = this.v8_1.length - 1 | 0;
      arrayCopy(tmp0_1, tmp2_0, tmp4_0, tmp6, endIndex);
    }
    this.v8_1[this.u8_1] = null;
    this.u8_1 = incremented(this, this.u8_1);
  } else {
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var index_0 = get_lastIndex_0(this);
    var internalLastIndex = positiveMod(this, this.u8_1 + index_0 | 0);
    if (internalIndex <= internalLastIndex) {
      var tmp0_2 = this.v8_1;
      var tmp2_1 = this.v8_1;
      var tmp6_0 = internalIndex + 1 | 0;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex_0 = internalLastIndex + 1 | 0;
      arrayCopy(tmp0_2, tmp2_1, internalIndex, tmp6_0, endIndex_0);
    } else {
      var tmp0_3 = this.v8_1;
      var tmp2_2 = this.v8_1;
      var tmp6_1 = internalIndex + 1 | 0;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex_1 = this.v8_1.length;
      arrayCopy(tmp0_3, tmp2_2, internalIndex, tmp6_1, endIndex_1);
      this.v8_1[this.v8_1.length - 1 | 0] = this.v8_1[0];
      var tmp0_4 = this.v8_1;
      var tmp2_3 = this.v8_1;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex_2 = internalLastIndex + 1 | 0;
      arrayCopy(tmp0_4, tmp2_3, 0, 1, endIndex_2);
    }
    this.v8_1[internalLastIndex] = null;
  }
  this.w8_1 = this.w8_1 - 1 | 0;
  return element;
};
protoOf(ArrayDeque).v2 = function () {
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!this.r()) {
    registerModification_0(this);
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var index = this.w8_1;
    var tail = positiveMod(this, this.u8_1 + index | 0);
    nullifyNonEmpty(this, this.u8_1, tail);
  }
  this.u8_1 = 0;
  this.w8_1 = 0;
};
protoOf(ArrayDeque).d9 = function (array) {
  var tmp = array.length >= this.w8_1 ? array : arrayOfNulls(array, this.w8_1);
  var dest = isArray(tmp) ? tmp : THROW_CCE();
  // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
  var index = this.w8_1;
  var tail = positiveMod(this, this.u8_1 + index | 0);
  if (this.u8_1 < tail) {
    var tmp0 = this.v8_1;
    // Inline function 'kotlin.collections.copyInto' call
    var startIndex = this.u8_1;
    arrayCopy(tmp0, dest, 0, startIndex, tail);
  } else {
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!this.r()) {
      var tmp0_0 = this.v8_1;
      var tmp6 = this.u8_1;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex = this.v8_1.length;
      arrayCopy(tmp0_0, dest, 0, tmp6, endIndex);
      var tmp0_1 = this.v8_1;
      // Inline function 'kotlin.collections.copyInto' call
      var destinationOffset = this.v8_1.length - this.u8_1 | 0;
      arrayCopy(tmp0_1, dest, destinationOffset, 0, tail);
    }
  }
  var tmp_0 = terminateCollectionToArray(this.w8_1, dest);
  return isArray(tmp_0) ? tmp_0 : THROW_CCE();
};
protoOf(ArrayDeque).m3 = function () {
  // Inline function 'kotlin.arrayOfNulls' call
  var size = this.w8_1;
  var tmp$ret$0 = Array(size);
  return this.d9(tmp$ret$0);
};
protoOf(ArrayDeque).toArray = function () {
  return this.m3();
};
protoOf(ArrayDeque).w2 = function (fromIndex, toIndex) {
  Companion_instance_4.a2(fromIndex, toIndex, this.w8_1);
  var length = toIndex - fromIndex | 0;
  if (length === 0)
    return Unit_instance;
  else if (length === this.w8_1) {
    this.v2();
    return Unit_instance;
  } else if (length === 1) {
    this.k2(fromIndex);
    return Unit_instance;
  }
  registerModification_0(this);
  if (fromIndex < (this.w8_1 - toIndex | 0)) {
    removeRangeShiftPreceding(this, fromIndex, toIndex);
    var newHead = positiveMod(this, this.u8_1 + length | 0);
    nullifyNonEmpty(this, this.u8_1, newHead);
    this.u8_1 = newHead;
  } else {
    removeRangeShiftSucceeding(this, fromIndex, toIndex);
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var index = this.w8_1;
    var tail = positiveMod(this, this.u8_1 + index | 0);
    nullifyNonEmpty(this, negativeMod(this, tail - length | 0), tail);
  }
  this.w8_1 = this.w8_1 - length | 0;
};
function ArrayDeque() {
  Companion_getInstance_7();
  this.u8_1 = 0;
  this.w8_1 = 0;
}
function collectionToArrayCommonImpl(collection) {
  if (collection.r()) {
    // Inline function 'kotlin.emptyArray' call
    return [];
  }
  // Inline function 'kotlin.arrayOfNulls' call
  var size = collection.l();
  var destination = Array(size);
  var iterator = collection.i();
  var index = 0;
  while (iterator.j()) {
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    destination[_unary__edvuaz] = iterator.k();
  }
  return destination;
}
function listOf_0(elements) {
  return elements.length > 0 ? asList(elements) : emptyList();
}
function get_lastIndex_0(_this__u8e3s4) {
  return _this__u8e3s4.l() - 1 | 0;
}
function emptyList() {
  return EmptyList_getInstance();
}
function optimizeReadOnlyList(_this__u8e3s4) {
  switch (_this__u8e3s4.l()) {
    case 0:
      return emptyList();
    case 1:
      return listOf(_this__u8e3s4.q(0));
    default:
      return _this__u8e3s4;
  }
}
function EmptyList() {
  EmptyList_instance = this;
  this.e9_1 = new Long(-1478467534, -1720727600);
}
protoOf(EmptyList).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, KtList) : false) {
    tmp = other.r();
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(EmptyList).hashCode = function () {
  return 1;
};
protoOf(EmptyList).toString = function () {
  return '[]';
};
protoOf(EmptyList).l = function () {
  return 0;
};
protoOf(EmptyList).r = function () {
  return true;
};
protoOf(EmptyList).f9 = function (element) {
  return false;
};
protoOf(EmptyList).z = function (element) {
  if (!false)
    return false;
  var tmp;
  if (false) {
    tmp = element;
  } else {
    tmp = THROW_CCE();
  }
  return this.f9(tmp);
};
protoOf(EmptyList).q = function (index) {
  throw IndexOutOfBoundsException_init_$Create$_0("Empty list doesn't contain element at index " + index + '.');
};
protoOf(EmptyList).g9 = function (element) {
  return -1;
};
protoOf(EmptyList).a1 = function (element) {
  if (!false)
    return -1;
  var tmp;
  if (false) {
    tmp = element;
  } else {
    tmp = THROW_CCE();
  }
  return this.g9(tmp);
};
protoOf(EmptyList).i = function () {
  return EmptyIterator_instance;
};
protoOf(EmptyList).s = function (index) {
  if (!(index === 0))
    throw IndexOutOfBoundsException_init_$Create$_0('Index: ' + index);
  return EmptyIterator_instance;
};
var EmptyList_instance;
function EmptyList_getInstance() {
  if (EmptyList_instance == null)
    new EmptyList();
  return EmptyList_instance;
}
function EmptyIterator() {
}
protoOf(EmptyIterator).j = function () {
  return false;
};
protoOf(EmptyIterator).q2 = function () {
  return false;
};
protoOf(EmptyIterator).r2 = function () {
  return 0;
};
protoOf(EmptyIterator).t2 = function () {
  return -1;
};
protoOf(EmptyIterator).k = function () {
  throw NoSuchElementException_init_$Create$();
};
protoOf(EmptyIterator).s2 = function () {
  throw NoSuchElementException_init_$Create$();
};
var EmptyIterator_instance;
function EmptyIterator_getInstance() {
  return EmptyIterator_instance;
}
function throwIndexOverflow() {
  throw ArithmeticException_init_$Create$_0('Index overflow has happened.');
}
function get_indices(_this__u8e3s4) {
  return numberRangeToNumber(0, _this__u8e3s4.l() - 1 | 0);
}
function listOfNotNull(elements) {
  return filterNotNull(elements);
}
function listOfNotNull_0(element) {
  return !(element == null) ? listOf(element) : emptyList();
}
function mutableListOf(elements) {
  var tmp;
  if (elements.length === 0) {
    tmp = ArrayList_init_$Create$();
  } else {
    // Inline function 'kotlin.collections.asArrayList' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = new ArrayList(elements);
  }
  return tmp;
}
function throwCountOverflow() {
  throw ArithmeticException_init_$Create$_0('Count overflow has happened.');
}
function collectionSizeOrDefault(_this__u8e3s4, default_0) {
  var tmp;
  if (isInterface(_this__u8e3s4, Collection)) {
    tmp = _this__u8e3s4.l();
  } else {
    tmp = default_0;
  }
  return tmp;
}
function flatten(_this__u8e3s4) {
  var result = ArrayList_init_$Create$();
  var _iterator__ex2g4s = _this__u8e3s4.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    addAll(result, element);
  }
  return result;
}
function getOrImplicitDefault(_this__u8e3s4, key) {
  if (isInterface(_this__u8e3s4, MapWithDefault))
    return _this__u8e3s4.h9(key);
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.getOrElseNullable' call
    var value = _this__u8e3s4.f1(key);
    if (value == null && !_this__u8e3s4.e1(key)) {
      throw NoSuchElementException_init_$Create$_0('Key ' + toString_0(key) + ' is missing in the map.');
    } else {
      tmp$ret$0 = (value == null ? true : !(value == null)) ? value : THROW_CCE();
      break $l$block;
    }
  }
  return tmp$ret$0;
}
function MapWithDefault() {
}
function getValue(_this__u8e3s4, key) {
  return getOrImplicitDefault(_this__u8e3s4, key);
}
function plus_1(_this__u8e3s4, pair) {
  var tmp;
  if (_this__u8e3s4.r()) {
    tmp = mapOf(pair);
  } else {
    // Inline function 'kotlin.apply' call
    var this_0 = LinkedHashMap_init_$Create$_1(_this__u8e3s4);
    this_0.d3(pair.x6_1, pair.y6_1);
    tmp = this_0;
  }
  return tmp;
}
function plus_2(_this__u8e3s4, pairs) {
  var tmp;
  if (_this__u8e3s4.r()) {
    tmp = toMap(pairs);
  } else {
    // Inline function 'kotlin.apply' call
    var this_0 = LinkedHashMap_init_$Create$_1(_this__u8e3s4);
    putAll(this_0, pairs);
    tmp = this_0;
  }
  return tmp;
}
function toMap(_this__u8e3s4) {
  if (isInterface(_this__u8e3s4, Collection)) {
    var tmp;
    switch (_this__u8e3s4.l()) {
      case 0:
        tmp = emptyMap();
        break;
      case 1:
        var tmp_0;
        if (isInterface(_this__u8e3s4, KtList)) {
          tmp_0 = _this__u8e3s4.q(0);
        } else {
          tmp_0 = _this__u8e3s4.i().k();
        }

        tmp = mapOf(tmp_0);
        break;
      default:
        tmp = toMap_0(_this__u8e3s4, LinkedHashMap_init_$Create$_0(mapCapacity(_this__u8e3s4.l())));
        break;
    }
    return tmp;
  }
  return optimizeReadOnlyMap(toMap_0(_this__u8e3s4, LinkedHashMap_init_$Create$()));
}
function emptyMap() {
  var tmp = EmptyMap_getInstance();
  return isInterface(tmp, KtMap) ? tmp : THROW_CCE();
}
function mapOf_0(pairs) {
  return pairs.length > 0 ? toMap_1(pairs, LinkedHashMap_init_$Create$_0(mapCapacity(pairs.length))) : emptyMap();
}
function putAll(_this__u8e3s4, pairs) {
  var _iterator__ex2g4s = pairs.i();
  while (_iterator__ex2g4s.j()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.k();
    var key = _destruct__k2r9zo.z6();
    var value = _destruct__k2r9zo.a7();
    _this__u8e3s4.d3(key, value);
  }
}
function toMap_0(_this__u8e3s4, destination) {
  // Inline function 'kotlin.apply' call
  putAll(destination, _this__u8e3s4);
  return destination;
}
function optimizeReadOnlyMap(_this__u8e3s4) {
  var tmp;
  switch (_this__u8e3s4.l()) {
    case 0:
      tmp = emptyMap();
      break;
    case 1:
      // Inline function 'kotlin.collections.toSingletonMapOrSelf' call

      tmp = _this__u8e3s4;
      break;
    default:
      tmp = _this__u8e3s4;
      break;
  }
  return tmp;
}
function EmptyMap() {
  EmptyMap_instance = this;
  this.i9_1 = new Long(-888910638, 1920087921);
}
protoOf(EmptyMap).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, KtMap) : false) {
    tmp = other.r();
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(EmptyMap).hashCode = function () {
  return 0;
};
protoOf(EmptyMap).toString = function () {
  return '{}';
};
protoOf(EmptyMap).l = function () {
  return 0;
};
protoOf(EmptyMap).r = function () {
  return true;
};
protoOf(EmptyMap).j9 = function (key) {
  return false;
};
protoOf(EmptyMap).e1 = function (key) {
  if (!(key == null ? true : !(key == null)))
    return false;
  return this.j9((key == null ? true : !(key == null)) ? key : THROW_CCE());
};
protoOf(EmptyMap).k9 = function (key) {
  return null;
};
protoOf(EmptyMap).f1 = function (key) {
  if (!(key == null ? true : !(key == null)))
    return null;
  return this.k9((key == null ? true : !(key == null)) ? key : THROW_CCE());
};
protoOf(EmptyMap).g1 = function () {
  return EmptySet_getInstance();
};
var EmptyMap_instance;
function EmptyMap_getInstance() {
  if (EmptyMap_instance == null)
    new EmptyMap();
  return EmptyMap_instance;
}
function toMap_1(_this__u8e3s4, destination) {
  // Inline function 'kotlin.apply' call
  putAll_0(destination, _this__u8e3s4);
  return destination;
}
function putAll_0(_this__u8e3s4, pairs) {
  var inductionVariable = 0;
  var last = pairs.length;
  while (inductionVariable < last) {
    var _destruct__k2r9zo = pairs[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    var key = _destruct__k2r9zo.z6();
    var value = _destruct__k2r9zo.a7();
    _this__u8e3s4.d3(key, value);
  }
}
function hashMapOf(pairs) {
  // Inline function 'kotlin.apply' call
  var this_0 = HashMap_init_$Create$_0(mapCapacity(pairs.length));
  putAll_0(this_0, pairs);
  return this_0;
}
function addAll(_this__u8e3s4, elements) {
  if (isInterface(elements, Collection))
    return _this__u8e3s4.p(elements);
  else {
    var result = false;
    var _iterator__ex2g4s = elements.i();
    while (_iterator__ex2g4s.j()) {
      var item = _iterator__ex2g4s.k();
      if (_this__u8e3s4.g(item))
        result = true;
    }
    return result;
  }
}
function removeAll(_this__u8e3s4, predicate) {
  return filterInPlace(_this__u8e3s4, predicate, true);
}
function filterInPlace(_this__u8e3s4, predicate, predicateResultToRemove) {
  if (!isInterface(_this__u8e3s4, RandomAccess)) {
    return filterInPlace_0(isInterface(_this__u8e3s4, MutableIterable) ? _this__u8e3s4 : THROW_CCE(), predicate, predicateResultToRemove);
  }
  var writeIndex = 0;
  var inductionVariable = 0;
  var last = get_lastIndex_0(_this__u8e3s4);
  if (inductionVariable <= last)
    $l$loop: do {
      var readIndex = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var element = _this__u8e3s4.q(readIndex);
      if (predicate(element) === predicateResultToRemove)
        continue $l$loop;
      if (!(writeIndex === readIndex)) {
        _this__u8e3s4.b2(writeIndex, element);
      }
      writeIndex = writeIndex + 1 | 0;
    }
     while (!(readIndex === last));
  if (writeIndex < _this__u8e3s4.l()) {
    var inductionVariable_0 = get_lastIndex_0(_this__u8e3s4);
    var last_0 = writeIndex;
    if (last_0 <= inductionVariable_0)
      do {
        var removeIndex = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + -1 | 0;
        _this__u8e3s4.k2(removeIndex);
      }
       while (!(removeIndex === last_0));
    return true;
  } else {
    return false;
  }
}
function filterInPlace_0(_this__u8e3s4, predicate, predicateResultToRemove) {
  var result = false;
  // Inline function 'kotlin.with' call
  var $this$with = _this__u8e3s4.i();
  while ($this$with.j())
    if (predicate($this$with.k()) === predicateResultToRemove) {
      $this$with.f2();
      result = true;
    }
  return result;
}
function IntIterator() {
}
protoOf(IntIterator).k = function () {
  return this.l9();
};
function asReversed(_this__u8e3s4) {
  return new ReversedListReadOnly(_this__u8e3s4);
}
function ReversedListReadOnly$listIterator$1(this$0, $index) {
  this.n9_1 = this$0;
  this.m9_1 = this$0.o9_1.s(reversePositionIndex(this$0, $index));
}
protoOf(ReversedListReadOnly$listIterator$1).j = function () {
  return this.m9_1.q2();
};
protoOf(ReversedListReadOnly$listIterator$1).q2 = function () {
  return this.m9_1.j();
};
protoOf(ReversedListReadOnly$listIterator$1).k = function () {
  return this.m9_1.s2();
};
protoOf(ReversedListReadOnly$listIterator$1).r2 = function () {
  return reverseIteratorIndex(this.n9_1, this.m9_1.t2());
};
protoOf(ReversedListReadOnly$listIterator$1).s2 = function () {
  return this.m9_1.k();
};
protoOf(ReversedListReadOnly$listIterator$1).t2 = function () {
  return reverseIteratorIndex(this.n9_1, this.m9_1.r2());
};
function ReversedListReadOnly(delegate) {
  AbstractList.call(this);
  this.o9_1 = delegate;
}
protoOf(ReversedListReadOnly).l = function () {
  return this.o9_1.l();
};
protoOf(ReversedListReadOnly).q = function (index) {
  return this.o9_1.q(reverseElementIndex(this, index));
};
protoOf(ReversedListReadOnly).i = function () {
  return this.s(0);
};
protoOf(ReversedListReadOnly).s = function (index) {
  return new ReversedListReadOnly$listIterator$1(this, index);
};
function reverseElementIndex(_this__u8e3s4, index) {
  var tmp;
  if (0 <= index ? index <= get_lastIndex_0(_this__u8e3s4) : false) {
    tmp = get_lastIndex_0(_this__u8e3s4) - index | 0;
  } else {
    throw IndexOutOfBoundsException_init_$Create$_0('Element index ' + index + ' must be in range [' + numberRangeToNumber(0, get_lastIndex_0(_this__u8e3s4)).toString() + '].');
  }
  return tmp;
}
function reversePositionIndex(_this__u8e3s4, index) {
  var tmp;
  if (0 <= index ? index <= _this__u8e3s4.l() : false) {
    tmp = _this__u8e3s4.l() - index | 0;
  } else {
    throw IndexOutOfBoundsException_init_$Create$_0('Position index ' + index + ' must be in range [' + numberRangeToNumber(0, _this__u8e3s4.l()).toString() + '].');
  }
  return tmp;
}
function reverseIteratorIndex(_this__u8e3s4, index) {
  return get_lastIndex_0(_this__u8e3s4) - index | 0;
}
function Sequence() {
}
function SequenceScope() {
}
function iterator(block) {
  var iterator = new SequenceBuilderIterator();
  iterator.t9_1 = createCoroutineUnintercepted(block, iterator, iterator);
  return iterator;
}
function nextNotReady($this) {
  if (!$this.j())
    throw NoSuchElementException_init_$Create$();
  else
    return $this.k();
}
function exceptionalState($this) {
  switch ($this.q9_1) {
    case 4:
      return NoSuchElementException_init_$Create$();
    case 5:
      return IllegalStateException_init_$Create$_0('Iterator has failed.');
    default:
      return IllegalStateException_init_$Create$_0('Unexpected state of the iterator: ' + $this.q9_1);
  }
}
function SequenceBuilderIterator() {
  SequenceScope.call(this);
  this.q9_1 = 0;
  this.r9_1 = null;
  this.s9_1 = null;
  this.t9_1 = null;
}
protoOf(SequenceBuilderIterator).j = function () {
  while (true) {
    switch (this.q9_1) {
      case 0:
        break;
      case 1:
        if (ensureNotNull(this.s9_1).j()) {
          this.q9_1 = 2;
          return true;
        } else {
          this.s9_1 = null;
        }

        break;
      case 4:
        return false;
      case 3:
      case 2:
        return true;
      default:
        throw exceptionalState(this);
    }
    this.q9_1 = 5;
    var step = ensureNotNull(this.t9_1);
    this.t9_1 = null;
    // Inline function 'kotlin.coroutines.resume' call
    // Inline function 'kotlin.Companion.success' call
    var tmp$ret$0 = _Result___init__impl__xyqfz8(Unit_instance);
    step.i6(tmp$ret$0);
  }
};
protoOf(SequenceBuilderIterator).k = function () {
  switch (this.q9_1) {
    case 0:
    case 1:
      return nextNotReady(this);
    case 2:
      this.q9_1 = 1;
      return ensureNotNull(this.s9_1).k();
    case 3:
      this.q9_1 = 0;
      var tmp = this.r9_1;
      var result = (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
      this.r9_1 = null;
      return result;
    default:
      throw exceptionalState(this);
  }
};
protoOf(SequenceBuilderIterator).p9 = function (value, $completion) {
  this.r9_1 = value;
  this.q9_1 = 3;
  this.t9_1 = $completion;
  return get_COROUTINE_SUSPENDED();
};
protoOf(SequenceBuilderIterator).u9 = function (result) {
  // Inline function 'kotlin.getOrThrow' call
  throwOnFailure(result);
  var tmp = _Result___get_value__impl__bjfvqg(result);
  if (!(tmp == null ? true : !(tmp == null)))
    THROW_CCE();
  this.q9_1 = 4;
};
protoOf(SequenceBuilderIterator).i6 = function (result) {
  return this.u9(result);
};
protoOf(SequenceBuilderIterator).d6 = function () {
  return EmptyCoroutineContext_getInstance();
};
function generateSequence(seed, nextFunction) {
  var tmp;
  if (seed == null) {
    tmp = EmptySequence_instance;
  } else {
    tmp = new GeneratorSequence(generateSequence$lambda(seed), nextFunction);
  }
  return tmp;
}
function TransformingSequence$iterator$1(this$0) {
  this.w9_1 = this$0;
  this.v9_1 = this$0.x9_1.i();
}
protoOf(TransformingSequence$iterator$1).k = function () {
  return this.w9_1.y9_1(this.v9_1.k());
};
protoOf(TransformingSequence$iterator$1).j = function () {
  return this.v9_1.j();
};
function TransformingSequence(sequence, transformer) {
  this.x9_1 = sequence;
  this.y9_1 = transformer;
}
protoOf(TransformingSequence).i = function () {
  return new TransformingSequence$iterator$1(this);
};
function calcNext($this) {
  while ($this.z9_1.j()) {
    var item = $this.z9_1.k();
    if ($this.ca_1.fa_1(item) === $this.ca_1.ea_1) {
      $this.ba_1 = item;
      $this.aa_1 = 1;
      return Unit_instance;
    }
  }
  $this.aa_1 = 0;
}
function FilteringSequence$iterator$1(this$0) {
  this.ca_1 = this$0;
  this.z9_1 = this$0.da_1.i();
  this.aa_1 = -1;
  this.ba_1 = null;
}
protoOf(FilteringSequence$iterator$1).k = function () {
  if (this.aa_1 === -1) {
    calcNext(this);
  }
  if (this.aa_1 === 0)
    throw NoSuchElementException_init_$Create$();
  var result = this.ba_1;
  this.ba_1 = null;
  this.aa_1 = -1;
  return (result == null ? true : !(result == null)) ? result : THROW_CCE();
};
protoOf(FilteringSequence$iterator$1).j = function () {
  if (this.aa_1 === -1) {
    calcNext(this);
  }
  return this.aa_1 === 1;
};
function FilteringSequence(sequence, sendWhen, predicate) {
  sendWhen = sendWhen === VOID ? true : sendWhen;
  this.da_1 = sequence;
  this.ea_1 = sendWhen;
  this.fa_1 = predicate;
}
protoOf(FilteringSequence).i = function () {
  return new FilteringSequence$iterator$1(this);
};
function EmptySequence() {
}
protoOf(EmptySequence).i = function () {
  return EmptyIterator_instance;
};
protoOf(EmptySequence).w = function (n) {
  return EmptySequence_instance;
};
var EmptySequence_instance;
function EmptySequence_getInstance() {
  return EmptySequence_instance;
}
function calcNext_0($this) {
  $this.ga_1 = $this.ha_1 === -2 ? $this.ia_1.ja_1() : $this.ia_1.ka_1(ensureNotNull($this.ga_1));
  $this.ha_1 = $this.ga_1 == null ? 0 : 1;
}
function GeneratorSequence$iterator$1(this$0) {
  this.ia_1 = this$0;
  this.ga_1 = null;
  this.ha_1 = -2;
}
protoOf(GeneratorSequence$iterator$1).k = function () {
  if (this.ha_1 < 0) {
    calcNext_0(this);
  }
  if (this.ha_1 === 0)
    throw NoSuchElementException_init_$Create$();
  var tmp = this.ga_1;
  var result = !(tmp == null) ? tmp : THROW_CCE();
  this.ha_1 = -1;
  return result;
};
protoOf(GeneratorSequence$iterator$1).j = function () {
  if (this.ha_1 < 0) {
    calcNext_0(this);
  }
  return this.ha_1 === 1;
};
function GeneratorSequence(getInitialValue, getNextValue) {
  this.ja_1 = getInitialValue;
  this.ka_1 = getNextValue;
}
protoOf(GeneratorSequence).i = function () {
  return new GeneratorSequence$iterator$1(this);
};
function DropTakeSequence() {
}
function generateSequence_0(seedFunction, nextFunction) {
  return new GeneratorSequence(seedFunction, nextFunction);
}
function emptySequence() {
  return EmptySequence_instance;
}
function TakeSequence$iterator$1(this$0) {
  this.la_1 = this$0.oa_1;
  this.ma_1 = this$0.na_1.i();
}
protoOf(TakeSequence$iterator$1).k = function () {
  if (this.la_1 === 0)
    throw NoSuchElementException_init_$Create$();
  this.la_1 = this.la_1 - 1 | 0;
  return this.ma_1.k();
};
protoOf(TakeSequence$iterator$1).j = function () {
  return this.la_1 > 0 && this.ma_1.j();
};
function TakeSequence(sequence, count) {
  this.na_1 = sequence;
  this.oa_1 = count;
  // Inline function 'kotlin.require' call
  if (!(this.oa_1 >= 0)) {
    var message = 'count must be non-negative, but was ' + this.oa_1 + '.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
}
protoOf(TakeSequence).w = function (n) {
  return n >= this.oa_1 ? this : new TakeSequence(this.na_1, n);
};
protoOf(TakeSequence).i = function () {
  return new TakeSequence$iterator$1(this);
};
function generateSequence$lambda($seed) {
  return function () {
    return $seed;
  };
}
function emptySet() {
  return EmptySet_getInstance();
}
function optimizeReadOnlySet(_this__u8e3s4) {
  switch (_this__u8e3s4.l()) {
    case 0:
      return emptySet();
    case 1:
      return setOf(_this__u8e3s4.i().k());
    default:
      return _this__u8e3s4;
  }
}
function hashSetOf(elements) {
  return toCollection(elements, HashSet_init_$Create$_0(mapCapacity(elements.length)));
}
function EmptySet() {
  EmptySet_instance = this;
  this.pa_1 = new Long(1993859828, 793161749);
}
protoOf(EmptySet).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, KtSet) : false) {
    tmp = other.r();
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(EmptySet).hashCode = function () {
  return 0;
};
protoOf(EmptySet).toString = function () {
  return '[]';
};
protoOf(EmptySet).l = function () {
  return 0;
};
protoOf(EmptySet).r = function () {
  return true;
};
protoOf(EmptySet).f9 = function (element) {
  return false;
};
protoOf(EmptySet).z = function (element) {
  if (!false)
    return false;
  var tmp;
  if (false) {
    tmp = element;
  } else {
    tmp = THROW_CCE();
  }
  return this.f9(tmp);
};
protoOf(EmptySet).qa = function (elements) {
  return elements.r();
};
protoOf(EmptySet).b1 = function (elements) {
  return this.qa(elements);
};
protoOf(EmptySet).i = function () {
  return EmptyIterator_instance;
};
var EmptySet_instance;
function EmptySet_getInstance() {
  if (EmptySet_instance == null)
    new EmptySet();
  return EmptySet_instance;
}
function checkWindowSizeStep(size, step) {
  // Inline function 'kotlin.require' call
  if (!(size > 0 && step > 0)) {
    var message = !(size === step) ? 'Both size ' + size + ' and step ' + step + ' must be greater than zero.' : 'size ' + size + ' must be greater than zero.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
}
function windowedIterator(iterator_0, size, step, partialWindows, reuseBuffer) {
  if (!iterator_0.j())
    return EmptyIterator_instance;
  return iterator(windowedIterator$slambda_0(size, step, iterator_0, reuseBuffer, partialWindows, null));
}
function RingBuffer_init_$Init$(capacity, $this) {
  // Inline function 'kotlin.arrayOfNulls' call
  var tmp$ret$0 = Array(capacity);
  RingBuffer.call($this, tmp$ret$0, 0);
  return $this;
}
function RingBuffer_init_$Create$(capacity) {
  return RingBuffer_init_$Init$(capacity, objectCreate(protoOf(RingBuffer)));
}
function RingBuffer$iterator$1(this$0) {
  this.va_1 = this$0;
  AbstractIterator.call(this);
  this.ta_1 = this$0.za_1;
  this.ua_1 = this$0.ya_1;
}
protoOf(RingBuffer$iterator$1).l8 = function () {
  if (this.ta_1 === 0) {
    this.n8();
  } else {
    var tmp = this.va_1.wa_1[this.ua_1];
    this.m8((tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE());
    var tmp_0 = this;
    var tmp0 = this.va_1;
    // Inline function 'kotlin.collections.RingBuffer.forward' call
    tmp_0.ua_1 = (this.ua_1 + 1 | 0) % tmp0.xa_1 | 0;
    this.ta_1 = this.ta_1 - 1 | 0;
  }
};
function RingBuffer(buffer, filledSize) {
  AbstractList.call(this);
  this.wa_1 = buffer;
  // Inline function 'kotlin.require' call
  if (!(filledSize >= 0)) {
    var message = 'ring buffer filled size should not be negative but it is ' + filledSize;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  // Inline function 'kotlin.require' call
  if (!(filledSize <= this.wa_1.length)) {
    var message_0 = 'ring buffer filled size: ' + filledSize + ' cannot be larger than the buffer size: ' + this.wa_1.length;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message_0));
  }
  this.xa_1 = this.wa_1.length;
  this.ya_1 = 0;
  this.za_1 = filledSize;
}
protoOf(RingBuffer).l = function () {
  return this.za_1;
};
protoOf(RingBuffer).q = function (index) {
  Companion_instance_4.k3(index, this.za_1);
  // Inline function 'kotlin.collections.RingBuffer.forward' call
  var tmp$ret$0 = (this.ya_1 + index | 0) % this.xa_1 | 0;
  var tmp = this.wa_1[tmp$ret$0];
  return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
};
protoOf(RingBuffer).ab = function () {
  return this.za_1 === this.xa_1;
};
protoOf(RingBuffer).i = function () {
  return new RingBuffer$iterator$1(this);
};
protoOf(RingBuffer).d9 = function (array) {
  var tmp;
  if (array.length < this.za_1) {
    // Inline function 'kotlin.collections.copyOf' call
    var newSize = this.za_1;
    tmp = copyOf_0(array, newSize);
  } else {
    tmp = isArray(array) ? array : THROW_CCE();
  }
  var result = tmp;
  var size = this.za_1;
  var widx = 0;
  var idx = this.ya_1;
  while (widx < size && idx < this.xa_1) {
    var tmp_0 = widx;
    var tmp_1 = this.wa_1[idx];
    result[tmp_0] = (tmp_1 == null ? true : !(tmp_1 == null)) ? tmp_1 : THROW_CCE();
    widx = widx + 1 | 0;
    idx = idx + 1 | 0;
  }
  idx = 0;
  while (widx < size) {
    var tmp_2 = widx;
    var tmp_3 = this.wa_1[idx];
    result[tmp_2] = (tmp_3 == null ? true : !(tmp_3 == null)) ? tmp_3 : THROW_CCE();
    widx = widx + 1 | 0;
    idx = idx + 1 | 0;
  }
  var tmp_4 = terminateCollectionToArray(size, result);
  return isArray(tmp_4) ? tmp_4 : THROW_CCE();
};
protoOf(RingBuffer).m3 = function () {
  // Inline function 'kotlin.arrayOfNulls' call
  var size = this.za_1;
  var tmp$ret$0 = Array(size);
  return this.d9(tmp$ret$0);
};
protoOf(RingBuffer).toArray = function () {
  return this.m3();
};
protoOf(RingBuffer).bb = function (maxCapacity) {
  var newCapacity = coerceAtMost((this.xa_1 + (this.xa_1 >> 1) | 0) + 1 | 0, maxCapacity);
  var tmp;
  if (this.ya_1 === 0) {
    // Inline function 'kotlin.collections.copyOf' call
    var this_0 = this.wa_1;
    tmp = copyOf_0(this_0, newCapacity);
  } else {
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp$ret$1 = Array(newCapacity);
    tmp = this.d9(tmp$ret$1);
  }
  var newBuffer = tmp;
  return new RingBuffer(newBuffer, this.za_1);
};
protoOf(RingBuffer).cb = function (element) {
  if (this.ab()) {
    throw IllegalStateException_init_$Create$_0('ring buffer is full');
  }
  // Inline function 'kotlin.collections.RingBuffer.forward' call
  var tmp$ret$0 = (this.ya_1 + this.za_1 | 0) % this.xa_1 | 0;
  this.wa_1[tmp$ret$0] = element;
  this.za_1 = this.za_1 + 1 | 0;
};
protoOf(RingBuffer).db = function (n) {
  // Inline function 'kotlin.require' call
  if (!(n >= 0)) {
    var message = "n shouldn't be negative but it is " + n;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  // Inline function 'kotlin.require' call
  if (!(n <= this.za_1)) {
    var message_0 = "n shouldn't be greater than the buffer size: n = " + n + ', size = ' + this.za_1;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message_0));
  }
  if (n > 0) {
    var start = this.ya_1;
    // Inline function 'kotlin.collections.RingBuffer.forward' call
    var end = (start + n | 0) % this.xa_1 | 0;
    if (start > end) {
      fill_0(this.wa_1, null, start, this.xa_1);
      fill_0(this.wa_1, null, 0, end);
    } else {
      fill_0(this.wa_1, null, start, end);
    }
    this.ya_1 = end;
    this.za_1 = this.za_1 - n | 0;
  }
};
function windowedIterator$slambda($size, $step, $iterator, $reuseBuffer, $partialWindows, resultContinuation) {
  this.mb_1 = $size;
  this.nb_1 = $step;
  this.ob_1 = $iterator;
  this.pb_1 = $reuseBuffer;
  this.qb_1 = $partialWindows;
  CoroutineImpl.call(this, resultContinuation);
}
protoOf(windowedIterator$slambda).zb = function ($this$iterator, $completion) {
  var tmp = this.ac($this$iterator, $completion);
  tmp.z5_1 = Unit_instance;
  tmp.a6_1 = null;
  return tmp.f6();
};
protoOf(windowedIterator$slambda).w6 = function (p1, $completion) {
  return this.zb(p1 instanceof SequenceScope ? p1 : THROW_CCE(), $completion);
};
protoOf(windowedIterator$slambda).f6 = function () {
  var suspendResult = this.z5_1;
  $sm: do
    try {
      var tmp = this.x5_1;
      switch (tmp) {
        case 0:
          this.y5_1 = 21;
          var bufferInitialCapacity = coerceAtMost(this.mb_1, 1024);
          this.ub_1 = this.nb_1 - this.mb_1 | 0;
          if (this.ub_1 >= 0) {
            this.sb_1 = ArrayList_init_$Create$_0(bufferInitialCapacity);
            this.tb_1 = 0;
            var tmp_0 = this;
            tmp_0.wb_1 = this.ob_1;
            this.x5_1 = 12;
            continue $sm;
          } else {
            this.xb_1 = RingBuffer_init_$Create$(bufferInitialCapacity);
            var tmp_1 = this;
            tmp_1.yb_1 = this.ob_1;
            this.x5_1 = 1;
            continue $sm;
          }

        case 1:
          if (!this.yb_1.j()) {
            this.x5_1 = 5;
            continue $sm;
          }

          var e = this.yb_1.k();
          this.xb_1.cb(e);
          if (this.xb_1.ab()) {
            if (this.xb_1.za_1 < this.mb_1) {
              this.xb_1 = this.xb_1.bb(this.mb_1);
              this.x5_1 = 1;
              continue $sm;
            } else {
              this.x5_1 = 2;
              continue $sm;
            }
          } else {
            this.x5_1 = 4;
            continue $sm;
          }

        case 2:
          this.x5_1 = 3;
          suspendResult = this.rb_1.p9(this.pb_1 ? this.xb_1 : ArrayList_init_$Create$_1(this.xb_1), this);
          if (suspendResult === get_COROUTINE_SUSPENDED()) {
            return suspendResult;
          }

          continue $sm;
        case 3:
          this.xb_1.db(this.nb_1);
          this.x5_1 = 4;
          continue $sm;
        case 4:
          this.x5_1 = 1;
          continue $sm;
        case 5:
          if (this.qb_1) {
            this.x5_1 = 6;
            continue $sm;
          } else {
            this.x5_1 = 11;
            continue $sm;
          }

        case 6:
          if (!(this.xb_1.za_1 > this.nb_1)) {
            this.x5_1 = 8;
            continue $sm;
          }

          this.x5_1 = 7;
          suspendResult = this.rb_1.p9(this.pb_1 ? this.xb_1 : ArrayList_init_$Create$_1(this.xb_1), this);
          if (suspendResult === get_COROUTINE_SUSPENDED()) {
            return suspendResult;
          }

          continue $sm;
        case 7:
          this.xb_1.db(this.nb_1);
          this.x5_1 = 6;
          continue $sm;
        case 8:
          if (!this.xb_1.r()) {
            this.x5_1 = 9;
            suspendResult = this.rb_1.p9(this.xb_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }
            continue $sm;
          } else {
            this.x5_1 = 10;
            continue $sm;
          }

        case 9:
          this.x5_1 = 10;
          continue $sm;
        case 10:
          this.x5_1 = 11;
          continue $sm;
        case 11:
          this.x5_1 = 20;
          continue $sm;
        case 12:
          if (!this.wb_1.j()) {
            this.x5_1 = 16;
            continue $sm;
          }

          this.vb_1 = this.wb_1.k();
          if (this.tb_1 > 0) {
            this.tb_1 = this.tb_1 - 1 | 0;
            this.x5_1 = 12;
            continue $sm;
          } else {
            this.x5_1 = 13;
            continue $sm;
          }

        case 13:
          this.sb_1.g(this.vb_1);
          if (this.sb_1.l() === this.mb_1) {
            this.x5_1 = 14;
            suspendResult = this.rb_1.p9(this.sb_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }
            continue $sm;
          } else {
            this.x5_1 = 15;
            continue $sm;
          }

        case 14:
          if (this.pb_1) {
            this.sb_1.v2();
          } else
            this.sb_1 = ArrayList_init_$Create$_0(this.mb_1);
          this.tb_1 = this.ub_1;
          this.x5_1 = 15;
          continue $sm;
        case 15:
          this.x5_1 = 12;
          continue $sm;
        case 16:
          if (!this.sb_1.r()) {
            if (this.qb_1 || this.sb_1.l() === this.mb_1) {
              this.x5_1 = 17;
              suspendResult = this.rb_1.p9(this.sb_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.x5_1 = 18;
              continue $sm;
            }
          } else {
            this.x5_1 = 19;
            continue $sm;
          }

        case 17:
          this.x5_1 = 18;
          continue $sm;
        case 18:
          this.x5_1 = 19;
          continue $sm;
        case 19:
          this.x5_1 = 20;
          continue $sm;
        case 20:
          return Unit_instance;
        case 21:
          throw this.a6_1;
      }
    } catch ($p) {
      var e_0 = $p;
      if (this.y5_1 === 21) {
        throw e_0;
      } else {
        this.x5_1 = this.y5_1;
        this.a6_1 = e_0;
      }
    }
   while (true);
};
protoOf(windowedIterator$slambda).ac = function ($this$iterator, completion) {
  var i = new windowedIterator$slambda(this.mb_1, this.nb_1, this.ob_1, this.pb_1, this.qb_1, completion);
  i.rb_1 = $this$iterator;
  return i;
};
function windowedIterator$slambda_0($size, $step, $iterator, $reuseBuffer, $partialWindows, resultContinuation) {
  var i = new windowedIterator$slambda($size, $step, $iterator, $reuseBuffer, $partialWindows, resultContinuation);
  var l = function ($this$iterator, $completion) {
    return i.zb($this$iterator, $completion);
  };
  l.$arity = 1;
  return l;
}
function compareBy(selectors) {
  // Inline function 'kotlin.require' call
  // Inline function 'kotlin.require' call
  if (!(selectors.length > 0)) {
    var message = 'Failed requirement.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  var tmp = compareBy$lambda(selectors);
  return new sam$kotlin_Comparator$0_0(tmp);
}
function compareValuesByImpl(a, b, selectors) {
  var inductionVariable = 0;
  var last = selectors.length;
  while (inductionVariable < last) {
    var fn = selectors[inductionVariable];
    inductionVariable = inductionVariable + 1 | 0;
    var v1 = fn(a);
    var v2 = fn(b);
    var diff = compareValues(v1, v2);
    if (!(diff === 0))
      return diff;
  }
  return 0;
}
function compareValues(a, b) {
  if (a === b)
    return 0;
  if (a == null)
    return -1;
  if (b == null)
    return 1;
  return compareTo((!(a == null) ? isComparable(a) : false) ? a : THROW_CCE(), b);
}
function sam$kotlin_Comparator$0_0(function_0) {
  this.bc_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_0).i8 = function (a, b) {
  return this.bc_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_0).compare = function (a, b) {
  return this.i8(a, b);
};
protoOf(sam$kotlin_Comparator$0_0).r1 = function () {
  return this.bc_1;
};
protoOf(sam$kotlin_Comparator$0_0).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.r1(), other.r1());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_0).hashCode = function () {
  return hashCode_0(this.r1());
};
function compareBy$lambda($selectors) {
  return function (a, b) {
    return compareValuesByImpl(a, b, $selectors);
  };
}
function Continuation() {
}
function Key() {
}
var Key_instance;
function Key_getInstance() {
  return Key_instance;
}
function ContinuationInterceptor() {
}
function EmptyCoroutineContext() {
  EmptyCoroutineContext_instance = this;
  this.cc_1 = new Long(0, 0);
}
protoOf(EmptyCoroutineContext).j6 = function (key) {
  return null;
};
protoOf(EmptyCoroutineContext).hashCode = function () {
  return 0;
};
protoOf(EmptyCoroutineContext).toString = function () {
  return 'EmptyCoroutineContext';
};
var EmptyCoroutineContext_instance;
function EmptyCoroutineContext_getInstance() {
  if (EmptyCoroutineContext_instance == null)
    new EmptyCoroutineContext();
  return EmptyCoroutineContext_instance;
}
function get_COROUTINE_SUSPENDED() {
  return CoroutineSingletons_COROUTINE_SUSPENDED_getInstance();
}
var CoroutineSingletons_COROUTINE_SUSPENDED_instance;
var CoroutineSingletons_UNDECIDED_instance;
var CoroutineSingletons_RESUMED_instance;
var CoroutineSingletons_entriesInitialized;
function CoroutineSingletons_initEntries() {
  if (CoroutineSingletons_entriesInitialized)
    return Unit_instance;
  CoroutineSingletons_entriesInitialized = true;
  CoroutineSingletons_COROUTINE_SUSPENDED_instance = new CoroutineSingletons('COROUTINE_SUSPENDED', 0);
  CoroutineSingletons_UNDECIDED_instance = new CoroutineSingletons('UNDECIDED', 1);
  CoroutineSingletons_RESUMED_instance = new CoroutineSingletons('RESUMED', 2);
}
function CoroutineSingletons(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function CoroutineSingletons_COROUTINE_SUSPENDED_getInstance() {
  CoroutineSingletons_initEntries();
  return CoroutineSingletons_COROUTINE_SUSPENDED_instance;
}
function enumEntries(entries) {
  return new EnumEntriesList(entries);
}
function EnumEntriesList(entries) {
  AbstractList.call(this);
  this.dc_1 = entries;
}
protoOf(EnumEntriesList).l = function () {
  return this.dc_1.length;
};
protoOf(EnumEntriesList).q = function (index) {
  Companion_instance_4.k3(index, this.dc_1.length);
  return this.dc_1[index];
};
protoOf(EnumEntriesList).ec = function (element) {
  if (element === null)
    return false;
  var target = getOrNull(this.dc_1, element.i1_1);
  return target === element;
};
protoOf(EnumEntriesList).z = function (element) {
  if (!(element instanceof Enum))
    return false;
  return this.ec(element instanceof Enum ? element : THROW_CCE());
};
protoOf(EnumEntriesList).fc = function (element) {
  if (element === null)
    return -1;
  var ordinal = element.i1_1;
  var target = getOrNull(this.dc_1, ordinal);
  return target === element ? ordinal : -1;
};
protoOf(EnumEntriesList).a1 = function (element) {
  if (!(element instanceof Enum))
    return -1;
  return this.fc(element instanceof Enum ? element : THROW_CCE());
};
function getProgressionLastElement(start, end, step) {
  var tmp;
  if (step > 0) {
    tmp = start >= end ? end : end - differenceModulo(end, start, step) | 0;
  } else if (step < 0) {
    tmp = start <= end ? end : end + differenceModulo(start, end, -step | 0) | 0;
  } else {
    throw IllegalArgumentException_init_$Create$_0('Step is zero.');
  }
  return tmp;
}
function differenceModulo(a, b, c) {
  return mod(mod(a, c) - mod(b, c) | 0, c);
}
function mod(a, b) {
  var mod = a % b | 0;
  return mod >= 0 ? mod : mod + b | 0;
}
function Default() {
  Default_instance = this;
  Random.call(this);
  this.gc_1 = defaultPlatformRandom();
}
protoOf(Default).hc = function (bitCount) {
  return this.gc_1.hc(bitCount);
};
protoOf(Default).l9 = function () {
  return this.gc_1.l9();
};
protoOf(Default).ic = function (until) {
  return this.gc_1.ic(until);
};
protoOf(Default).jc = function (from, until) {
  return this.gc_1.jc(from, until);
};
protoOf(Default).kc = function () {
  return this.gc_1.kc();
};
protoOf(Default).lc = function (from, until) {
  return this.gc_1.lc(from, until);
};
protoOf(Default).mc = function () {
  return this.gc_1.mc();
};
var Default_instance;
function Default_getInstance() {
  if (Default_instance == null)
    new Default();
  return Default_instance;
}
function Random() {
  Default_getInstance();
}
protoOf(Random).l9 = function () {
  return this.hc(32);
};
protoOf(Random).ic = function (until) {
  return this.jc(0, until);
};
protoOf(Random).jc = function (from, until) {
  checkRangeBounds(from, until);
  var n = until - from | 0;
  if (n > 0 || n === -2147483648) {
    var tmp;
    if ((n & (-n | 0)) === n) {
      var bitCount = fastLog2(n);
      tmp = this.hc(bitCount);
    } else {
      var v;
      do {
        var bits = this.l9() >>> 1 | 0;
        v = bits % n | 0;
      }
       while (((bits - v | 0) + (n - 1 | 0) | 0) < 0);
      tmp = v;
    }
    var rnd = tmp;
    return from + rnd | 0;
  } else {
    while (true) {
      var rnd_0 = this.l9();
      if (from <= rnd_0 ? rnd_0 < until : false)
        return rnd_0;
    }
  }
};
protoOf(Random).kc = function () {
  return doubleFromParts(this.hc(26), this.hc(27));
};
protoOf(Random).lc = function (from, until) {
  checkRangeBounds_0(from, until);
  var size = until - from;
  var tmp;
  if (isInfinite(size) && isFinite(from) && isFinite(until)) {
    var r1 = this.kc() * (until / 2 - from / 2);
    tmp = from + r1 + r1;
  } else {
    tmp = from + this.kc() * size;
  }
  var r = tmp;
  return r >= until ? nextDown(until) : r;
};
protoOf(Random).mc = function () {
  return this.hc(24) / 16777216;
};
function checkRangeBounds(from, until) {
  // Inline function 'kotlin.require' call
  if (!(until > from)) {
    var message = boundsErrorMessage(from, until);
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return Unit_instance;
}
function fastLog2(value) {
  // Inline function 'kotlin.countLeadingZeroBits' call
  return 31 - clz32(value) | 0;
}
function checkRangeBounds_0(from, until) {
  // Inline function 'kotlin.require' call
  if (!(until > from)) {
    var message = boundsErrorMessage(from, until);
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return Unit_instance;
}
function boundsErrorMessage(from, until) {
  return 'Random range is empty: [' + toString_1(from) + ', ' + toString_1(until) + ').';
}
function Random_0(seed) {
  return XorWowRandom_init_$Create$(seed, seed >> 31);
}
function takeUpperBits(_this__u8e3s4, bitCount) {
  return (_this__u8e3s4 >>> (32 - bitCount | 0) | 0) & (-bitCount | 0) >> 31;
}
function XorWowRandom_init_$Init$(seed1, seed2, $this) {
  XorWowRandom.call($this, seed1, seed2, 0, 0, ~seed1, seed1 << 10 ^ (seed2 >>> 4 | 0));
  return $this;
}
function XorWowRandom_init_$Create$(seed1, seed2) {
  return XorWowRandom_init_$Init$(seed1, seed2, objectCreate(protoOf(XorWowRandom)));
}
function checkInvariants($this) {
  // Inline function 'kotlin.require' call
  if (!!(($this.nc_1 | $this.oc_1 | $this.pc_1 | $this.qc_1 | $this.rc_1) === 0)) {
    var message = 'Initial state must have at least one non-zero element.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
}
function Companion_8() {
  Companion_instance_8 = this;
  this.tc_1 = new Long(0, 0);
}
var Companion_instance_8;
function Companion_getInstance_8() {
  if (Companion_instance_8 == null)
    new Companion_8();
  return Companion_instance_8;
}
function XorWowRandom(x, y, z, w, v, addend) {
  Companion_getInstance_8();
  Random.call(this);
  this.nc_1 = x;
  this.oc_1 = y;
  this.pc_1 = z;
  this.qc_1 = w;
  this.rc_1 = v;
  this.sc_1 = addend;
  checkInvariants(this);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < 64)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      this.l9();
    }
     while (inductionVariable < 64);
}
protoOf(XorWowRandom).l9 = function () {
  var t = this.nc_1;
  t = t ^ (t >>> 2 | 0);
  this.nc_1 = this.oc_1;
  this.oc_1 = this.pc_1;
  this.pc_1 = this.qc_1;
  var v0 = this.rc_1;
  this.qc_1 = v0;
  t = t ^ t << 1 ^ v0 ^ v0 << 4;
  this.rc_1 = t;
  this.sc_1 = this.sc_1 + 362437 | 0;
  return t + this.sc_1 | 0;
};
protoOf(XorWowRandom).hc = function (bitCount) {
  return takeUpperBits(this.l9(), bitCount);
};
function Companion_9() {
  Companion_instance_9 = this;
  this.u_1 = new IntRange(1, 0);
}
var Companion_instance_9;
function Companion_getInstance_9() {
  if (Companion_instance_9 == null)
    new Companion_9();
  return Companion_instance_9;
}
function IntRange(start, endInclusive) {
  Companion_getInstance_9();
  IntProgression.call(this, start, endInclusive, 1);
}
protoOf(IntRange).s7 = function () {
  return this.uc_1;
};
protoOf(IntRange).t7 = function () {
  return this.vc_1;
};
protoOf(IntRange).xc = function () {
  if (this.vc_1 === 2147483647) {
    // Inline function 'kotlin.error' call
    var message = 'Cannot return the exclusive upper bound of a range that includes MAX_VALUE.';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  return this.vc_1 + 1 | 0;
};
protoOf(IntRange).yc = function (value) {
  return this.uc_1 <= value && value <= this.vc_1;
};
protoOf(IntRange).zc = function (value) {
  return this.yc(typeof value === 'number' ? value : THROW_CCE());
};
protoOf(IntRange).r = function () {
  return this.uc_1 > this.vc_1;
};
protoOf(IntRange).equals = function (other) {
  var tmp;
  if (other instanceof IntRange) {
    tmp = this.r() && other.r() || (this.uc_1 === other.uc_1 && this.vc_1 === other.vc_1);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(IntRange).hashCode = function () {
  return this.r() ? -1 : imul_0(31, this.uc_1) + this.vc_1 | 0;
};
protoOf(IntRange).toString = function () {
  return '' + this.uc_1 + '..' + this.vc_1;
};
function IntProgressionIterator(first, last, step) {
  IntIterator.call(this);
  this.ad_1 = step;
  this.bd_1 = last;
  this.cd_1 = this.ad_1 > 0 ? first <= last : first >= last;
  this.dd_1 = this.cd_1 ? first : this.bd_1;
}
protoOf(IntProgressionIterator).j = function () {
  return this.cd_1;
};
protoOf(IntProgressionIterator).l9 = function () {
  var value = this.dd_1;
  if (value === this.bd_1) {
    if (!this.cd_1)
      throw NoSuchElementException_init_$Create$();
    this.cd_1 = false;
  } else {
    this.dd_1 = this.dd_1 + this.ad_1 | 0;
  }
  return value;
};
function Companion_10() {
}
protoOf(Companion_10).v = function (rangeStart, rangeEnd, step) {
  return new IntProgression(rangeStart, rangeEnd, step);
};
var Companion_instance_10;
function Companion_getInstance_10() {
  return Companion_instance_10;
}
function IntProgression(start, endInclusive, step) {
  if (step === 0)
    throw IllegalArgumentException_init_$Create$_0('Step must be non-zero.');
  if (step === -2147483648)
    throw IllegalArgumentException_init_$Create$_0('Step must be greater than Int.MIN_VALUE to avoid overflow on negation.');
  this.uc_1 = start;
  this.vc_1 = getProgressionLastElement(start, endInclusive, step);
  this.wc_1 = step;
}
protoOf(IntProgression).i = function () {
  return new IntProgressionIterator(this.uc_1, this.vc_1, this.wc_1);
};
protoOf(IntProgression).r = function () {
  return this.wc_1 > 0 ? this.uc_1 > this.vc_1 : this.uc_1 < this.vc_1;
};
protoOf(IntProgression).equals = function (other) {
  var tmp;
  if (other instanceof IntProgression) {
    tmp = this.r() && other.r() || (this.uc_1 === other.uc_1 && this.vc_1 === other.vc_1 && this.wc_1 === other.wc_1);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(IntProgression).hashCode = function () {
  return this.r() ? -1 : imul_0(31, imul_0(31, this.uc_1) + this.vc_1 | 0) + this.wc_1 | 0;
};
protoOf(IntProgression).toString = function () {
  return this.wc_1 > 0 ? '' + this.uc_1 + '..' + this.vc_1 + ' step ' + this.wc_1 : '' + this.uc_1 + ' downTo ' + this.vc_1 + ' step ' + (-this.wc_1 | 0);
};
function OpenEndRange() {
}
function rangeUntil(_this__u8e3s4, that) {
  return new OpenEndFloatRange(_this__u8e3s4, that);
}
function OpenEndFloatRange(start, endExclusive) {
  this.ed_1 = start;
  this.fd_1 = endExclusive;
}
protoOf(OpenEndFloatRange).s7 = function () {
  return this.ed_1;
};
protoOf(OpenEndFloatRange).xc = function () {
  return this.fd_1;
};
protoOf(OpenEndFloatRange).gd = function (value) {
  return value >= this.ed_1 && value < this.fd_1;
};
protoOf(OpenEndFloatRange).zc = function (value) {
  return this.gd(typeof value === 'number' ? value : THROW_CCE());
};
protoOf(OpenEndFloatRange).r = function () {
  return !(this.ed_1 < this.fd_1);
};
protoOf(OpenEndFloatRange).equals = function (other) {
  var tmp;
  if (other instanceof OpenEndFloatRange) {
    tmp = this.r() && other.r() || (this.ed_1 === other.ed_1 && this.fd_1 === other.fd_1);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(OpenEndFloatRange).hashCode = function () {
  return this.r() ? -1 : imul_0(31, getNumberHashCode(this.ed_1)) + getNumberHashCode(this.fd_1) | 0;
};
protoOf(OpenEndFloatRange).toString = function () {
  return '' + this.ed_1 + '..<' + this.fd_1;
};
function appendElement(_this__u8e3s4, element, transform) {
  if (!(transform == null))
    _this__u8e3s4.h(transform(element));
  else {
    if (element == null ? true : isCharSequence(element))
      _this__u8e3s4.h(element);
    else {
      if (element instanceof Char)
        _this__u8e3s4.s5(element.hd_1);
      else {
        _this__u8e3s4.h(toString_1(element));
      }
    }
  }
}
function equals_0(_this__u8e3s4, other, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  if (_this__u8e3s4 === other)
    return true;
  if (!ignoreCase)
    return false;
  var thisUpper = uppercaseChar(_this__u8e3s4);
  var otherUpper = uppercaseChar(other);
  var tmp;
  if (thisUpper === otherUpper) {
    tmp = true;
  } else {
    // Inline function 'kotlin.text.lowercaseChar' call
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp$ret$2 = toString(thisUpper).toLowerCase();
    var tmp_0 = charCodeAt(tmp$ret$2, 0);
    // Inline function 'kotlin.text.lowercaseChar' call
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp$ret$6 = toString(otherUpper).toLowerCase();
    tmp = tmp_0 === charCodeAt(tmp$ret$6, 0);
  }
  return tmp;
}
function toIntOrNull(_this__u8e3s4) {
  return toIntOrNull_0(_this__u8e3s4, 10);
}
function toIntOrNull_0(_this__u8e3s4, radix) {
  checkRadix(radix);
  var length = _this__u8e3s4.length;
  if (length === 0)
    return null;
  var start;
  var isNegative;
  var limit;
  var firstChar = charCodeAt(_this__u8e3s4, 0);
  if (Char__compareTo_impl_ypi4mb(firstChar, _Char___init__impl__6a9atx(48)) < 0) {
    if (length === 1)
      return null;
    start = 1;
    if (firstChar === _Char___init__impl__6a9atx(45)) {
      isNegative = true;
      limit = -2147483648;
    } else if (firstChar === _Char___init__impl__6a9atx(43)) {
      isNegative = false;
      limit = -2147483647;
    } else
      return null;
  } else {
    start = 0;
    isNegative = false;
    limit = -2147483647;
  }
  var limitForMaxRadix = -59652323;
  var limitBeforeMul = limitForMaxRadix;
  var result = 0;
  var inductionVariable = start;
  if (inductionVariable < length)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var digit = digitOf(charCodeAt(_this__u8e3s4, i), radix);
      if (digit < 0)
        return null;
      if (result < limitBeforeMul) {
        if (limitBeforeMul === limitForMaxRadix) {
          limitBeforeMul = limit / radix | 0;
          if (result < limitBeforeMul) {
            return null;
          }
        } else {
          return null;
        }
      }
      result = imul_0(result, radix);
      if (result < (limit + digit | 0))
        return null;
      result = result - digit | 0;
    }
     while (inductionVariable < length);
  return isNegative ? result : -result | 0;
}
function numberFormatError(input) {
  throw NumberFormatException_init_$Create$_0("Invalid number format: '" + input + "'");
}
function split(_this__u8e3s4, delimiters, ignoreCase, limit) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  limit = limit === VOID ? 0 : limit;
  if (delimiters.length === 1) {
    var delimiter = delimiters[0];
    // Inline function 'kotlin.text.isEmpty' call
    if (!(charSequenceLength(delimiter) === 0)) {
      return split_0(_this__u8e3s4, delimiter, ignoreCase, limit);
    }
  }
  // Inline function 'kotlin.collections.map' call
  var this_0 = asIterable(rangesDelimitedBy(_this__u8e3s4, delimiters, VOID, ignoreCase, limit));
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var tmp$ret$1 = substring_0(_this__u8e3s4, item);
    destination.g(tmp$ret$1);
  }
  return destination;
}
function removeSuffix(_this__u8e3s4, suffix) {
  if (endsWith_0(_this__u8e3s4, suffix)) {
    return substring(_this__u8e3s4, 0, _this__u8e3s4.length - charSequenceLength(suffix) | 0);
  }
  return _this__u8e3s4;
}
function split_0(_this__u8e3s4, delimiter, ignoreCase, limit) {
  requireNonNegativeLimit(limit);
  var currentOffset = 0;
  var nextIndex = indexOf_0(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
  if (nextIndex === -1 || limit === 1) {
    return listOf(toString_1(_this__u8e3s4));
  }
  var isLimited = limit > 0;
  var result = ArrayList_init_$Create$_0(isLimited ? coerceAtMost(limit, 10) : 10);
  $l$loop: do {
    var tmp2 = currentOffset;
    // Inline function 'kotlin.text.substring' call
    var endIndex = nextIndex;
    var tmp$ret$0 = toString_1(charSequenceSubSequence(_this__u8e3s4, tmp2, endIndex));
    result.g(tmp$ret$0);
    currentOffset = nextIndex + delimiter.length | 0;
    if (isLimited && result.l() === (limit - 1 | 0))
      break $l$loop;
    nextIndex = indexOf_0(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
  }
   while (!(nextIndex === -1));
  var tmp2_0 = currentOffset;
  // Inline function 'kotlin.text.substring' call
  var endIndex_0 = charSequenceLength(_this__u8e3s4);
  var tmp$ret$1 = toString_1(charSequenceSubSequence(_this__u8e3s4, tmp2_0, endIndex_0));
  result.g(tmp$ret$1);
  return result;
}
function rangesDelimitedBy(_this__u8e3s4, delimiters, startIndex, ignoreCase, limit) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  limit = limit === VOID ? 0 : limit;
  requireNonNegativeLimit(limit);
  var delimitersList = asList(delimiters);
  return new DelimitedRangesSequence(_this__u8e3s4, startIndex, limit, rangesDelimitedBy$lambda(delimitersList, ignoreCase));
}
function substring_0(_this__u8e3s4, range) {
  return toString_1(charSequenceSubSequence(_this__u8e3s4, range.s7(), range.t7() + 1 | 0));
}
function endsWith_0(_this__u8e3s4, suffix, ignoreCase) {
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  var tmp_0;
  if (!ignoreCase) {
    tmp_0 = typeof _this__u8e3s4 === 'string';
  } else {
    tmp_0 = false;
  }
  if (tmp_0) {
    tmp = typeof suffix === 'string';
  } else {
    tmp = false;
  }
  if (tmp)
    return endsWith(_this__u8e3s4, suffix);
  else {
    return regionMatchesImpl(_this__u8e3s4, charSequenceLength(_this__u8e3s4) - charSequenceLength(suffix) | 0, suffix, 0, charSequenceLength(suffix), ignoreCase);
  }
}
function requireNonNegativeLimit(limit) {
  // Inline function 'kotlin.require' call
  if (!(limit >= 0)) {
    var message = 'Limit must be non-negative, but was ' + limit;
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  return Unit_instance;
}
function indexOf_0(_this__u8e3s4, string, startIndex, ignoreCase) {
  startIndex = startIndex === VOID ? 0 : startIndex;
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  var tmp_0;
  if (ignoreCase) {
    tmp_0 = true;
  } else {
    tmp_0 = !(typeof _this__u8e3s4 === 'string');
  }
  if (tmp_0) {
    tmp = indexOf_1(_this__u8e3s4, string, startIndex, charSequenceLength(_this__u8e3s4), ignoreCase);
  } else {
    // Inline function 'kotlin.text.nativeIndexOf' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = _this__u8e3s4.indexOf(string, startIndex);
  }
  return tmp;
}
function calcNext_1($this) {
  if ($this.kd_1 < 0) {
    $this.id_1 = 0;
    $this.ld_1 = null;
  } else {
    var tmp;
    var tmp_0;
    if ($this.nd_1.qd_1 > 0) {
      $this.md_1 = $this.md_1 + 1 | 0;
      tmp_0 = $this.md_1 >= $this.nd_1.qd_1;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = true;
    } else {
      tmp = $this.kd_1 > charSequenceLength($this.nd_1.od_1);
    }
    if (tmp) {
      $this.ld_1 = numberRangeToNumber($this.jd_1, get_lastIndex_1($this.nd_1.od_1));
      $this.kd_1 = -1;
    } else {
      var match = $this.nd_1.rd_1($this.nd_1.od_1, $this.kd_1);
      if (match == null) {
        $this.ld_1 = numberRangeToNumber($this.jd_1, get_lastIndex_1($this.nd_1.od_1));
        $this.kd_1 = -1;
      } else {
        var index = match.z6();
        var length = match.a7();
        $this.ld_1 = until($this.jd_1, index);
        $this.jd_1 = index + length | 0;
        $this.kd_1 = $this.jd_1 + (length === 0 ? 1 : 0) | 0;
      }
    }
    $this.id_1 = 1;
  }
}
function DelimitedRangesSequence$iterator$1(this$0) {
  this.nd_1 = this$0;
  this.id_1 = -1;
  this.jd_1 = coerceIn(this$0.pd_1, 0, charSequenceLength(this$0.od_1));
  this.kd_1 = this.jd_1;
  this.ld_1 = null;
  this.md_1 = 0;
}
protoOf(DelimitedRangesSequence$iterator$1).k = function () {
  if (this.id_1 === -1) {
    calcNext_1(this);
  }
  if (this.id_1 === 0)
    throw NoSuchElementException_init_$Create$();
  var tmp = this.ld_1;
  var result = tmp instanceof IntRange ? tmp : THROW_CCE();
  this.ld_1 = null;
  this.id_1 = -1;
  return result;
};
protoOf(DelimitedRangesSequence$iterator$1).j = function () {
  if (this.id_1 === -1) {
    calcNext_1(this);
  }
  return this.id_1 === 1;
};
function DelimitedRangesSequence(input, startIndex, limit, getNextMatch) {
  this.od_1 = input;
  this.pd_1 = startIndex;
  this.qd_1 = limit;
  this.rd_1 = getNextMatch;
}
protoOf(DelimitedRangesSequence).i = function () {
  return new DelimitedRangesSequence$iterator$1(this);
};
function findAnyOf(_this__u8e3s4, strings, startIndex, ignoreCase, last) {
  if (!ignoreCase && strings.l() === 1) {
    var string = single(strings);
    var index = !last ? indexOf_0(_this__u8e3s4, string, startIndex) : lastIndexOf(_this__u8e3s4, string, startIndex);
    return index < 0 ? null : to(index, string);
  }
  var indices = !last ? numberRangeToNumber(coerceAtLeast_0(startIndex, 0), charSequenceLength(_this__u8e3s4)) : downTo(coerceAtMost(startIndex, get_lastIndex_1(_this__u8e3s4)), 0);
  if (typeof _this__u8e3s4 === 'string') {
    var inductionVariable = indices.uc_1;
    var last_0 = indices.vc_1;
    var step = indices.wc_1;
    if (step > 0 && inductionVariable <= last_0 || (step < 0 && last_0 <= inductionVariable))
      do {
        var index_0 = inductionVariable;
        inductionVariable = inductionVariable + step | 0;
        var tmp$ret$1;
        $l$block: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var _iterator__ex2g4s = strings.i();
          while (_iterator__ex2g4s.j()) {
            var element = _iterator__ex2g4s.k();
            if (regionMatches(element, 0, _this__u8e3s4, index_0, element.length, ignoreCase)) {
              tmp$ret$1 = element;
              break $l$block;
            }
          }
          tmp$ret$1 = null;
        }
        var matchingString = tmp$ret$1;
        if (!(matchingString == null))
          return to(index_0, matchingString);
      }
       while (!(index_0 === last_0));
  } else {
    var inductionVariable_0 = indices.uc_1;
    var last_1 = indices.vc_1;
    var step_0 = indices.wc_1;
    if (step_0 > 0 && inductionVariable_0 <= last_1 || (step_0 < 0 && last_1 <= inductionVariable_0))
      do {
        var index_1 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + step_0 | 0;
        var tmp$ret$3;
        $l$block_0: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var _iterator__ex2g4s_0 = strings.i();
          while (_iterator__ex2g4s_0.j()) {
            var element_0 = _iterator__ex2g4s_0.k();
            if (regionMatchesImpl(element_0, 0, _this__u8e3s4, index_1, element_0.length, ignoreCase)) {
              tmp$ret$3 = element_0;
              break $l$block_0;
            }
          }
          tmp$ret$3 = null;
        }
        var matchingString_0 = tmp$ret$3;
        if (!(matchingString_0 == null))
          return to(index_1, matchingString_0);
      }
       while (!(index_1 === last_1));
  }
  return null;
}
function regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
  if (otherOffset < 0 || thisOffset < 0 || thisOffset > (charSequenceLength(_this__u8e3s4) - length | 0) || otherOffset > (charSequenceLength(other) - length | 0)) {
    return false;
  }
  var inductionVariable = 0;
  if (inductionVariable < length)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (!equals_0(charSequenceGet(_this__u8e3s4, thisOffset + index | 0), charSequenceGet(other, otherOffset + index | 0), ignoreCase))
        return false;
    }
     while (inductionVariable < length);
  return true;
}
function indexOf_1(_this__u8e3s4, other, startIndex, endIndex, ignoreCase, last) {
  last = last === VOID ? false : last;
  var indices = !last ? numberRangeToNumber(coerceAtLeast_0(startIndex, 0), coerceAtMost(endIndex, charSequenceLength(_this__u8e3s4))) : downTo(coerceAtMost(startIndex, get_lastIndex_1(_this__u8e3s4)), coerceAtLeast_0(endIndex, 0));
  var tmp;
  if (typeof _this__u8e3s4 === 'string') {
    tmp = typeof other === 'string';
  } else {
    tmp = false;
  }
  if (tmp) {
    var inductionVariable = indices.uc_1;
    var last_0 = indices.vc_1;
    var step = indices.wc_1;
    if (step > 0 && inductionVariable <= last_0 || (step < 0 && last_0 <= inductionVariable))
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + step | 0;
        if (regionMatches(other, 0, _this__u8e3s4, index, other.length, ignoreCase))
          return index;
      }
       while (!(index === last_0));
  } else {
    var inductionVariable_0 = indices.uc_1;
    var last_1 = indices.vc_1;
    var step_0 = indices.wc_1;
    if (step_0 > 0 && inductionVariable_0 <= last_1 || (step_0 < 0 && last_1 <= inductionVariable_0))
      do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + step_0 | 0;
        if (regionMatchesImpl(other, 0, _this__u8e3s4, index_0, charSequenceLength(other), ignoreCase))
          return index_0;
      }
       while (!(index_0 === last_1));
  }
  return -1;
}
function get_lastIndex_1(_this__u8e3s4) {
  return charSequenceLength(_this__u8e3s4) - 1 | 0;
}
function lastIndexOf(_this__u8e3s4, string, startIndex, ignoreCase) {
  startIndex = startIndex === VOID ? get_lastIndex_1(_this__u8e3s4) : startIndex;
  ignoreCase = ignoreCase === VOID ? false : ignoreCase;
  var tmp;
  var tmp_0;
  if (ignoreCase) {
    tmp_0 = true;
  } else {
    tmp_0 = !(typeof _this__u8e3s4 === 'string');
  }
  if (tmp_0) {
    tmp = indexOf_1(_this__u8e3s4, string, startIndex, 0, ignoreCase, true);
  } else {
    // Inline function 'kotlin.text.nativeLastIndexOf' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp = _this__u8e3s4.lastIndexOf(string, startIndex);
  }
  return tmp;
}
function isBlank(_this__u8e3s4) {
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.text.all' call
    var inductionVariable = 0;
    while (inductionVariable < charSequenceLength(_this__u8e3s4)) {
      var element = charSequenceGet(_this__u8e3s4, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      if (!isWhitespace(element)) {
        tmp$ret$1 = false;
        break $l$block;
      }
    }
    tmp$ret$1 = true;
  }
  return tmp$ret$1;
}
function padStart(_this__u8e3s4, length, padChar) {
  padChar = padChar === VOID ? _Char___init__impl__6a9atx(32) : padChar;
  return toString_1(padStart_0(isCharSequence(_this__u8e3s4) ? _this__u8e3s4 : THROW_CCE(), length, padChar));
}
function padStart_0(_this__u8e3s4, length, padChar) {
  padChar = padChar === VOID ? _Char___init__impl__6a9atx(32) : padChar;
  if (length < 0)
    throw IllegalArgumentException_init_$Create$_0('Desired length ' + length + ' is less than zero.');
  if (length <= charSequenceLength(_this__u8e3s4))
    return charSequenceSubSequence(_this__u8e3s4, 0, charSequenceLength(_this__u8e3s4));
  var sb = StringBuilder_init_$Create$(length);
  var inductionVariable = 1;
  var last = length - charSequenceLength(_this__u8e3s4) | 0;
  if (inductionVariable <= last)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      sb.s5(padChar);
    }
     while (!(i === last));
  sb.h(_this__u8e3s4);
  return sb;
}
function trim(_this__u8e3s4) {
  // Inline function 'kotlin.text.trim' call
  var startIndex = 0;
  var endIndex = charSequenceLength(_this__u8e3s4) - 1 | 0;
  var startFound = false;
  $l$loop: while (startIndex <= endIndex) {
    var index = !startFound ? startIndex : endIndex;
    var p0 = charSequenceGet(_this__u8e3s4, index);
    var match = isWhitespace(p0);
    if (!startFound) {
      if (!match)
        startFound = true;
      else
        startIndex = startIndex + 1 | 0;
    } else {
      if (!match)
        break $l$loop;
      else
        endIndex = endIndex - 1 | 0;
    }
  }
  return charSequenceSubSequence(_this__u8e3s4, startIndex, endIndex + 1 | 0);
}
function rangesDelimitedBy$lambda($delimitersList, $ignoreCase) {
  return function ($this$DelimitedRangesSequence, currentIndex) {
    var tmp0_safe_receiver = findAnyOf($this$DelimitedRangesSequence, $delimitersList, currentIndex, $ignoreCase, false);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = to(tmp0_safe_receiver.x6_1, tmp0_safe_receiver.y6_1.length);
    }
    return tmp;
  };
}
function UnsafeLazyImpl(initializer) {
  this.sd_1 = initializer;
  this.td_1 = UNINITIALIZED_VALUE_instance;
}
protoOf(UnsafeLazyImpl).d1 = function () {
  if (this.td_1 === UNINITIALIZED_VALUE_instance) {
    this.td_1 = ensureNotNull(this.sd_1)();
    this.sd_1 = null;
  }
  var tmp = this.td_1;
  return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
};
protoOf(UnsafeLazyImpl).ud = function () {
  return !(this.td_1 === UNINITIALIZED_VALUE_instance);
};
protoOf(UnsafeLazyImpl).toString = function () {
  return this.ud() ? toString_0(this.d1()) : 'Lazy value not initialized yet.';
};
function UNINITIALIZED_VALUE() {
}
var UNINITIALIZED_VALUE_instance;
function UNINITIALIZED_VALUE_getInstance() {
  return UNINITIALIZED_VALUE_instance;
}
function _Result___init__impl__xyqfz8(value) {
  return value;
}
function _Result___get_value__impl__bjfvqg($this) {
  return $this;
}
function _Result___get_isFailure__impl__jpiriv($this) {
  var tmp = _Result___get_value__impl__bjfvqg($this);
  return tmp instanceof Failure;
}
function Result__exceptionOrNull_impl_p6xea9($this) {
  var tmp;
  if (_Result___get_value__impl__bjfvqg($this) instanceof Failure) {
    tmp = _Result___get_value__impl__bjfvqg($this).vd_1;
  } else {
    tmp = null;
  }
  return tmp;
}
function Companion_11() {
}
var Companion_instance_11;
function Companion_getInstance_11() {
  return Companion_instance_11;
}
function Failure(exception) {
  this.vd_1 = exception;
}
protoOf(Failure).equals = function (other) {
  var tmp;
  if (other instanceof Failure) {
    tmp = equals(this.vd_1, other.vd_1);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(Failure).hashCode = function () {
  return hashCode_0(this.vd_1);
};
protoOf(Failure).toString = function () {
  return 'Failure(' + this.vd_1.toString() + ')';
};
function createFailure(exception) {
  return new Failure(exception);
}
function throwOnFailure(_this__u8e3s4) {
  var tmp = _Result___get_value__impl__bjfvqg(_this__u8e3s4);
  if (tmp instanceof Failure)
    throw _Result___get_value__impl__bjfvqg(_this__u8e3s4).vd_1;
}
function NotImplementedError(message) {
  message = message === VOID ? 'An operation is not implemented.' : message;
  Error_init_$Init$_0(message, this);
  captureStack(this, NotImplementedError);
}
function Triple(first, second, third) {
  this.wd_1 = first;
  this.xd_1 = second;
  this.yd_1 = third;
}
protoOf(Triple).toString = function () {
  return '(' + toString_0(this.wd_1) + ', ' + toString_0(this.xd_1) + ', ' + toString_0(this.yd_1) + ')';
};
protoOf(Triple).z6 = function () {
  return this.wd_1;
};
protoOf(Triple).a7 = function () {
  return this.xd_1;
};
protoOf(Triple).zd = function () {
  return this.yd_1;
};
protoOf(Triple).hashCode = function () {
  var result = this.wd_1 == null ? 0 : hashCode_0(this.wd_1);
  result = imul_0(result, 31) + (this.xd_1 == null ? 0 : hashCode_0(this.xd_1)) | 0;
  result = imul_0(result, 31) + (this.yd_1 == null ? 0 : hashCode_0(this.yd_1)) | 0;
  return result;
};
protoOf(Triple).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Triple))
    return false;
  if (!equals(this.wd_1, other.wd_1))
    return false;
  if (!equals(this.xd_1, other.xd_1))
    return false;
  if (!equals(this.yd_1, other.yd_1))
    return false;
  return true;
};
function Pair(first, second) {
  this.x6_1 = first;
  this.y6_1 = second;
}
protoOf(Pair).toString = function () {
  return '(' + toString_0(this.x6_1) + ', ' + toString_0(this.y6_1) + ')';
};
protoOf(Pair).z6 = function () {
  return this.x6_1;
};
protoOf(Pair).a7 = function () {
  return this.y6_1;
};
protoOf(Pair).hashCode = function () {
  var result = this.x6_1 == null ? 0 : hashCode_0(this.x6_1);
  result = imul_0(result, 31) + (this.y6_1 == null ? 0 : hashCode_0(this.y6_1)) | 0;
  return result;
};
protoOf(Pair).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Pair))
    return false;
  if (!equals(this.x6_1, other.x6_1))
    return false;
  if (!equals(this.y6_1, other.y6_1))
    return false;
  return true;
};
function to(_this__u8e3s4, that) {
  return new Pair(_this__u8e3s4, that);
}
function runLength($this, cards) {
  if (cards.r())
    return 0;
  var n = 1;
  while (n < cards.l() && Card__stacksOn_impl_jh39rh(cards.q(cards.l() - n | 0).ae_1, cards.q((cards.l() - n | 0) - 1 | 0).ae_1, $this.ge_1.ce_1)) {
    n = n + 1 | 0;
  }
  return n;
}
function Companion_12() {
  this.je_1 = 10;
  this.ke_1 = 10;
  this.le_1 = 4;
  this.me_1 = 6;
}
var Companion_instance_12;
function Companion_getInstance_12() {
  return Companion_instance_12;
}
function Board$canMove$delegate$lambda(this$0) {
  return function () {
    // Inline function 'kotlin.collections.isNotEmpty' call
    return !Solver_instance.ne(this$0).r();
  };
}
function Board$_get_canMove_$ref_dfz0n3() {
  return function (p0) {
    return p0.oe();
  };
}
function Board$isStuck$delegate$lambda(this$0) {
  return function () {
    return !this$0.pe() && Solver_instance.qe(this$0);
  };
}
function Board$_get_isStuck_$ref_byier4() {
  return function (p0) {
    return p0.re();
  };
}
function Board$toString$lambda(it) {
  return joinToString_0(it, ' ');
}
function Board(columns, cell, rules) {
  cell = cell === VOID ? null : cell;
  rules = rules === VOID ? new Rules() : rules;
  this.ee_1 = columns;
  this.fe_1 = cell;
  this.ge_1 = rules;
  var tmp = this;
  tmp.he_1 = lazy(Board$canMove$delegate$lambda(this));
  var tmp_0 = this;
  tmp_0.ie_1 = lazy(Board$isStuck$delegate$lambda(this));
}
protoOf(Board).se = function (column) {
  var cards = this.ee_1.q(column);
  return cards.l() === 4 && _Card___get_isPicture__impl__27mo0u(cards.q(0).ae_1) && runLength(this, cards) === cards.l();
};
protoOf(Board).te = function (from) {
  var tmp;
  if (from === 10) {
    var tmp_0;
    var tmp_1 = this.fe_1;
    if ((tmp_1 == null ? null : new Card(tmp_1)) == null) {
      tmp_0 = 0;
    } else {
      tmp_0 = 1;
    }
    tmp = tmp_0;
  } else if (this.se(from)) {
    tmp = 0;
  } else {
    tmp = runLength(this, this.ee_1.q(from));
  }
  return tmp;
};
protoOf(Board).ue = function (move) {
  var from = move.z6();
  var to = move.a7();
  var count = move.zd();
  if (!(0 <= from ? from <= 10 : false) || !(0 <= to ? to <= 10 : false) || from === to)
    return false;
  if (!(1 <= count ? count <= this.te(from) : false))
    return false;
  if (to === 10) {
    var tmp;
    var tmp_0;
    if (this.ge_1.de_1) {
      var tmp_1 = this.fe_1;
      tmp_0 = (tmp_1 == null ? null : new Card(tmp_1)) == null;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = count === 1;
    } else {
      tmp = false;
    }
    return tmp;
  }
  var target = this.ee_1.q(to);
  return target.r() || Card__stacksOn_impl_jh39rh(first(this.ye(from, count)).ae_1, last(target).ae_1, this.ge_1.ce_1);
};
protoOf(Board).ye = function (from, count) {
  var tmp;
  if (from === 10) {
    var tmp_0 = this.fe_1;
    tmp = listOfNotNull_0(tmp_0 == null ? null : new Card(tmp_0));
  } else {
    tmp = takeLast(this.ee_1.q(from), count);
  }
  return tmp;
};
protoOf(Board).ze = function (move) {
  // Inline function 'kotlin.require' call
  if (!this.ue(move)) {
    var message = 'Illegal move ' + move.toString();
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  var cards = this.ye(move.ve_1, move.xe_1);
  var next = toMutableList_0(this.ee_1);
  var nextCell = this.fe_1;
  if (move.ve_1 === 10)
    nextCell = null;
  else {
    next.b2(move.ve_1, dropLast(this.ee_1.q(move.ve_1), move.xe_1));
  }
  if (move.we_1 === 10) {
    var tmp = single_0(cards);
    nextCell = tmp == null ? null : tmp.ae_1;
  } else {
    next.b2(move.we_1, plus(next.q(move.we_1), cards));
  }
  return new Board(next, nextCell, this.ge_1);
};
protoOf(Board).pe = function () {
  var tmp;
  var tmp_0 = this.fe_1;
  if ((tmp_0 == null ? null : new Card(tmp_0)) == null) {
    var tmp0 = get_indices(this.ee_1);
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp_1;
      if (isInterface(tmp0, Collection)) {
        tmp_1 = tmp0.r();
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var inductionVariable = tmp0.uc_1;
      var last = tmp0.vc_1;
      if (inductionVariable <= last)
        do {
          var element = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var i = element;
          if (!(this.ee_1.q(i).r() || this.af(i))) {
            tmp$ret$0 = false;
            break $l$block_0;
          }
        }
         while (!(element === last));
      tmp$ret$0 = true;
    }
    tmp = tmp$ret$0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(Board).oe = function () {
  var tmp0 = this.he_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('canMove', 1, tmp, Board$_get_canMove_$ref_dfz0n3(), null);
  return tmp0.d1();
};
protoOf(Board).re = function () {
  var tmp0 = this.ie_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('isStuck', 1, tmp, Board$_get_isStuck_$ref_byier4(), null);
  return tmp0.d1();
};
protoOf(Board).af = function (column) {
  var cards = this.ee_1.q(column);
  return this.se(column) || (cards.l() === 6 && !_Card___get_isPicture__impl__27mo0u(cards.q(0).ae_1) && runLength(this, cards) === cards.l());
};
protoOf(Board).equals = function (other) {
  var tmp;
  var tmp_0;
  var tmp_1;
  if (other instanceof Board) {
    tmp_1 = equals(this.ee_1, other.ee_1);
  } else {
    tmp_1 = false;
  }
  if (tmp_1) {
    var tmp_2 = this.fe_1;
    var tmp_3 = tmp_2 == null ? null : new Card(tmp_2);
    var tmp_4 = other.fe_1;
    tmp_0 = equals(tmp_3, tmp_4 == null ? null : new Card(tmp_4));
  } else {
    tmp_0 = false;
  }
  if (tmp_0) {
    tmp = this.ge_1.equals(other.ge_1);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(Board).hashCode = function () {
  var tmp = imul_0(hashCode_0(this.ee_1), 31);
  var tmp0_safe_receiver = this.fe_1;
  var tmp_0;
  var tmp_1 = tmp0_safe_receiver;
  if ((tmp_1 == null ? null : new Card(tmp_1)) == null) {
    tmp_0 = null;
  } else {
    tmp_0 = _Card___get_id__impl__xft0kt(tmp0_safe_receiver);
  }
  var tmp1_elvis_lhs = tmp_0;
  return tmp + (tmp1_elvis_lhs == null ? -1 : tmp1_elvis_lhs) | 0;
};
protoOf(Board).toString = function () {
  var tmp0_elvis_lhs = this.fe_1;
  var tmp;
  var tmp_0 = tmp0_elvis_lhs;
  if ((tmp_0 == null ? null : new Card(tmp_0)) == null) {
    tmp = '-';
  } else {
    tmp = new Card(tmp0_elvis_lhs);
  }
  var tmp_1 = '\ncell: ' + toString_1(tmp);
  return joinToString_0(this.ee_1, '\n', VOID, tmp_1, VOID, VOID, Board$toString$lambda);
};
function Move(from, to, count) {
  count = count === VOID ? 1 : count;
  this.ve_1 = from;
  this.we_1 = to;
  this.xe_1 = count;
}
protoOf(Move).z6 = function () {
  return this.ve_1;
};
protoOf(Move).a7 = function () {
  return this.we_1;
};
protoOf(Move).zd = function () {
  return this.xe_1;
};
protoOf(Move).toString = function () {
  return 'Move(from=' + this.ve_1 + ', to=' + this.we_1 + ', count=' + this.xe_1 + ')';
};
protoOf(Move).hashCode = function () {
  var result = this.ve_1;
  result = imul_0(result, 31) + this.we_1 | 0;
  result = imul_0(result, 31) + this.xe_1 | 0;
  return result;
};
protoOf(Move).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Move))
    return false;
  if (!(this.ve_1 === other.ve_1))
    return false;
  if (!(this.we_1 === other.we_1))
    return false;
  if (!(this.xe_1 === other.xe_1))
    return false;
  return true;
};
function _Card___init__impl__3owu5t(id) {
  return id;
}
function _Card___get_id__impl__xft0kt($this) {
  return $this;
}
function _Card___get_rank__impl__u5fbgc($this) {
  return (_Card___get_id__impl__xft0kt($this) % 10 | 0) + 5 | 0;
}
function _Card___get_suit__impl__austad($this) {
  return get_entries().q(_Card___get_id__impl__xft0kt($this) / 10 | 0);
}
function _Card___get_isPicture__impl__27mo0u($this) {
  return _Card___get_rank__impl__u5fbgc($this) >= 11;
}
function _Card___get_label__impl__c21b8e($this) {
  switch (_Card___get_rank__impl__u5fbgc($this)) {
    case 11:
      return 'J';
    case 12:
      return 'Q';
    case 13:
      return 'K';
    case 14:
      return 'A';
    default:
      return _Card___get_rank__impl__u5fbgc($this).toString();
  }
}
function Card__stacksOn_impl_jh39rh($this, below, strict) {
  return !(_Card___get_isPicture__impl__27mo0u($this) === _Card___get_isPicture__impl__27mo0u(below)) ? false : _Card___get_isPicture__impl__27mo0u($this) ? _Card___get_suit__impl__austad($this).equals(_Card___get_suit__impl__austad(below)) && (!strict || _Card___get_rank__impl__u5fbgc($this) === (_Card___get_rank__impl__u5fbgc(below) + 1 | 0)) : _Card___get_rank__impl__u5fbgc($this) === (_Card___get_rank__impl__u5fbgc(below) - 1 | 0) && !(_Card___get_suit__impl__austad($this).df_1 === _Card___get_suit__impl__austad(below).df_1);
}
function Card__toString_impl_43ht0v($this) {
  return _Card___get_label__impl__c21b8e($this) + toString(charCodeAt(_Card___get_suit__impl__austad($this).h1_1, 0));
}
function Companion_13() {
  this.ef_1 = 10;
  this.ff_1 = 40;
  this.gf_1 = 5;
  this.hf_1 = 10;
  this.if_1 = 11;
}
var Companion_instance_13;
function Companion_getInstance_13() {
  return Companion_instance_13;
}
function Card__hashCode_impl_punptq($this) {
  return $this;
}
function Card__equals_impl_1eyfmq($this, other) {
  if (!(other instanceof Card))
    return false;
  if (!($this === other.ae_1))
    return false;
  return true;
}
function Card(id) {
  this.ae_1 = id;
}
protoOf(Card).toString = function () {
  return Card__toString_impl_43ht0v(this.ae_1);
};
protoOf(Card).hashCode = function () {
  return Card__hashCode_impl_punptq(this.ae_1);
};
protoOf(Card).equals = function (other) {
  return Card__equals_impl_1eyfmq(this.ae_1, other);
};
var Suit_SPADES_instance;
var Suit_HEARTS_instance;
var Suit_CLUBS_instance;
var Suit_DIAMONDS_instance;
function values() {
  return [Suit_SPADES_getInstance(), Suit_HEARTS_getInstance(), Suit_CLUBS_getInstance(), Suit_DIAMONDS_getInstance()];
}
function get_entries() {
  if ($ENTRIES == null)
    $ENTRIES = enumEntries(values());
  return $ENTRIES;
}
var Suit_entriesInitialized;
function Suit_initEntries() {
  if (Suit_entriesInitialized)
    return Unit_instance;
  Suit_entriesInitialized = true;
  Suit_SPADES_instance = new Suit('SPADES', 0, false);
  Suit_HEARTS_instance = new Suit('HEARTS', 1, true);
  Suit_CLUBS_instance = new Suit('CLUBS', 2, false);
  Suit_DIAMONDS_instance = new Suit('DIAMONDS', 3, true);
}
var $ENTRIES;
function Suit(name, ordinal, isRed) {
  Enum.call(this, name, ordinal);
  this.df_1 = isRed;
}
function Suit_SPADES_getInstance() {
  Suit_initEntries();
  return Suit_SPADES_instance;
}
function Suit_HEARTS_getInstance() {
  Suit_initEntries();
  return Suit_HEARTS_instance;
}
function Suit_CLUBS_getInstance() {
  Suit_initEntries();
  return Suit_CLUBS_instance;
}
function Suit_DIAMONDS_getInstance() {
  Suit_initEntries();
  return Suit_DIAMONDS_instance;
}
function suits($this, board) {
  return !board.pe() && !(Solver_instance.jf(board) == null) && (!board.ge_1.be_1.equals(Level_HARD_getInstance()) || CasualPlayer_instance.mf(board));
}
function Deal() {
  this.nf_1 = 1000000;
}
protoOf(Deal).of = function (number, rules) {
  var random = new JavaRandom(fromInt(number));
  // Inline function 'kotlin.collections.MutableList' call
  var list = ArrayList_init_$Create$_0(40);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < 40)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp$ret$0 = new Card(_Card___init__impl__3owu5t(index));
      list.g(tmp$ret$0);
    }
     while (inductionVariable < 40);
  var deck = list;
  var inductionVariable_0 = get_lastIndex_0(deck);
  if (1 <= inductionVariable_0)
    do {
      var i = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + -1 | 0;
      var j = random.ic(i + 1 | 0);
      // Inline function 'kotlin.also' call
      var this_0 = deck.q(j);
      this_0.ae_1;
      deck.b2(j, deck.q(i));
      var tmp$ret$5 = this_0.ae_1;
      deck.b2(i, new Card(tmp$ret$5));
    }
     while (1 <= inductionVariable_0);
  return new Board(chunked(deck, 4), VOID, rules);
};
protoOf(Deal).qf = function (start, rules) {
  // Inline function 'kotlin.mod' call
  var r = start % 1000000 | 0;
  var number = r + (1000000 & ((r ^ 1000000) & (r | (-r | 0))) >> 31) | 0;
  while (!suits(this, this.of(number, rules)))
    number = (number + 1 | 0) % 1000000 | 0;
  return number;
};
var Deal_instance;
function Deal_getInstance() {
  return Deal_instance;
}
function Companion_14() {
}
protoOf(Companion_14).rf = function (text) {
  var parts = split(text, [';']);
  if (!(parts.l() === mapOf_0([to('1', 3), to('2', 5), to('3', 6)]).f1(parts.q(0))))
    return null;
  var tmp;
  if (parts.q(0) === '3') {
    var tmp0_elvis_lhs = Companion_getInstance_16().uf(parts.q(5));
    var tmp_0;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp_0 = tmp0_elvis_lhs;
    }
    tmp = tmp_0;
  } else {
    tmp = new Rules();
  }
  var rules = tmp;
  var tmp1_safe_receiver = toIntOrNull(parts.q(1));
  var tmp_1;
  if (tmp1_safe_receiver == null) {
    tmp_1 = null;
  } else {
    // Inline function 'kotlin.takeIf' call
    var tmp_2;
    if (0 <= tmp1_safe_receiver ? tmp1_safe_receiver < 1000000 : false) {
      tmp_2 = tmp1_safe_receiver;
    } else {
      tmp_2 = null;
    }
    tmp_1 = tmp_2;
  }
  var tmp2_elvis_lhs = tmp_1;
  var tmp_3;
  if (tmp2_elvis_lhs == null) {
    return null;
  } else {
    tmp_3 = tmp2_elvis_lhs;
  }
  var game = new Game(tmp_3, rules);
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = split(parts.q(2), [',']);
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(element) > 0) {
      destination.g(element);
    }
  }
  var _iterator__ex2g4s_0 = destination.i();
  while (_iterator__ex2g4s_0.j()) {
    var item = _iterator__ex2g4s_0.k();
    // Inline function 'kotlin.collections.map' call
    var this_0 = split(item, ['-']);
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s_1 = this_0.i();
    while (_iterator__ex2g4s_1.j()) {
      var item_0 = _iterator__ex2g4s_1.k();
      var tmp0_elvis_lhs_0 = toIntOrNull(item_0);
      var tmp_4;
      if (tmp0_elvis_lhs_0 == null) {
        return null;
      } else {
        tmp_4 = tmp0_elvis_lhs_0;
      }
      var tmp$ret$6 = tmp_4;
      destination_0.g(tmp$ret$6);
    }
    var n = destination_0;
    if (!(n.l() === 3) || !game.ze(new Move(n.q(0), n.q(1), n.q(2))))
      return null;
  }
  if (parts.q(0) === '1') {
    if (game.cg() > 0)
      game.zf_1 = null;
  } else {
    var tmp_5 = game;
    var tmp3_safe_receiver = toIntOrNull(parts.q(3));
    var tmp_6;
    if (tmp3_safe_receiver == null) {
      tmp_6 = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_7;
      if (tmp3_safe_receiver >= 0) {
        tmp_7 = tmp3_safe_receiver;
      } else {
        tmp_7 = null;
      }
      tmp_6 = tmp_7;
    }
    var tmp4_elvis_lhs = tmp_6;
    var tmp_8;
    if (tmp4_elvis_lhs == null) {
      return null;
    } else {
      tmp_8 = tmp4_elvis_lhs;
    }
    tmp_5.ag_1 = tmp_8;
    var tmp_9 = game;
    var tmp_10;
    if (parts.q(4) === '?') {
      tmp_10 = null;
    } else {
      var tmp5_safe_receiver = toDoubleOrNull(parts.q(4));
      var tmp_11;
      if (tmp5_safe_receiver == null) {
        tmp_11 = null;
      } else {
        // Inline function 'kotlin.takeIf' call
        var tmp_12;
        if (isFinite(tmp5_safe_receiver) && tmp5_safe_receiver >= 0) {
          tmp_12 = tmp5_safe_receiver;
        } else {
          tmp_12 = null;
        }
        tmp_11 = tmp_12;
      }
      var tmp6_elvis_lhs = tmp_11;
      var tmp_13;
      if (tmp6_elvis_lhs == null) {
        return null;
      } else {
        tmp_13 = tmp6_elvis_lhs;
      }
      tmp_10 = tmp_13;
    }
    tmp_9.zf_1 = tmp_10;
  }
  return game;
};
var Companion_instance_14;
function Companion_getInstance_14() {
  return Companion_instance_14;
}
function Game$target$delegate$lambda($knownTarget, this$0) {
  return function () {
    var tmp0_elvis_lhs = $knownTarget;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      var tmp1_safe_receiver = Solver_instance.jf(Deal_instance.of(this$0.vf_1, this$0.wf_1));
      tmp = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.l();
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
}
function Game$_get_target_$ref_eohp2d() {
  return function (p0) {
    return p0.dg();
  };
}
function Game$encode$lambda(it) {
  return '' + it.ve_1 + '-' + it.we_1 + '-' + it.xe_1;
}
function Game(deal, rules, knownTarget) {
  rules = rules === VOID ? new Rules() : rules;
  knownTarget = knownTarget === VOID ? null : knownTarget;
  this.vf_1 = deal;
  this.wf_1 = rules;
  this.xf_1 = Deal_instance.of(this.vf_1, this.wf_1);
  var tmp = this;
  // Inline function 'kotlin.collections.mutableListOf' call
  tmp.yf_1 = ArrayList_init_$Create$();
  this.zf_1 = 0.0;
  this.ag_1 = 0;
  var tmp_0 = this;
  tmp_0.bg_1 = lazy(Game$target$delegate$lambda(knownTarget, this));
}
protoOf(Game).dg = function () {
  var tmp0 = this.bg_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('target', 1, tmp, Game$_get_target_$ref_eohp2d(), null);
  return tmp0.d1();
};
protoOf(Game).eg = function () {
  var tmp;
  if (this.pe()) {
    // Inline function 'kotlin.let' call
    var it = this.dg();
    tmp = (!(it == null) && this.cg() <= it);
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(Game).cg = function () {
  return this.yf_1.l();
};
protoOf(Game).pe = function () {
  return this.xf_1.pe();
};
protoOf(Game).fg = function () {
  return (this.cg() > 0 || this.ag_1 > 0) && !this.pe();
};
protoOf(Game).ze = function (move) {
  if (!this.xf_1.ue(move))
    return false;
  this.xf_1 = this.xf_1.ze(move);
  // Inline function 'kotlin.collections.plusAssign' call
  this.yf_1.g(move);
  return true;
};
protoOf(Game).gg = function () {
  this.yf_1.v2();
  this.xf_1 = Deal_instance.of(this.vf_1, this.wf_1);
  this.ag_1 = this.ag_1 + 1 | 0;
};
protoOf(Game).hg = function (more) {
  var tmp = this;
  var tmp0_safe_receiver = this.zf_1;
  tmp.zf_1 = tmp0_safe_receiver == null ? null : tmp0_safe_receiver + more;
};
protoOf(Game).ig = function () {
  var moves = joinToString_0(this.yf_1, ',', VOID, VOID, VOID, VOID, Game$encode$lambda);
  var tmp = this.ag_1;
  var tmp0_elvis_lhs = this.zf_1;
  return '3;' + this.vf_1 + ';' + moves + ';' + tmp + ';' + toString_1(tmp0_elvis_lhs == null ? '?' : tmp0_elvis_lhs) + ';' + this.wf_1.jg();
};
function Heap(order) {
  this.kg_1 = order;
  this.lg_1 = ArrayList_init_$Create$();
}
protoOf(Heap).mg = function () {
  // Inline function 'kotlin.collections.isNotEmpty' call
  return !this.lg_1.r();
};
protoOf(Heap).cb = function (item) {
  var i = this.lg_1.l();
  // Inline function 'kotlin.collections.plusAssign' call
  this.lg_1.g(item);
  $l$loop: while (i > 0) {
    var parent = (i - 1 | 0) / 2 | 0;
    if (this.kg_1.compare(this.lg_1.q(parent), item) <= 0)
      break $l$loop;
    this.lg_1.b2(i, this.lg_1.q(parent));
    i = parent;
  }
  this.lg_1.b2(i, item);
};
protoOf(Heap).ng = function () {
  var first = this.lg_1.q(0);
  var last = this.lg_1.k2(get_lastIndex_0(this.lg_1));
  if (this.lg_1.r())
    return first;
  var i = 0;
  $l$loop: while ((imul_0(2, i) + 1 | 0) < this.lg_1.l()) {
    var child = imul_0(2, i) + 1 | 0;
    if ((child + 1 | 0) < this.lg_1.l() && this.kg_1.compare(this.lg_1.q(child + 1 | 0), this.lg_1.q(child)) < 0) {
      child = child + 1 | 0;
    }
    if (this.kg_1.compare(last, this.lg_1.q(child)) <= 0)
      break $l$loop;
    this.lg_1.b2(i, this.lg_1.q(child));
    i = child;
  }
  this.lg_1.b2(i, last);
  return first;
};
function next($this, bits) {
  var tmp = $this;
  // Inline function 'kotlin.Long.plus' call
  var this_0 = multiply($this.pf_1, new Long(-554899859, 5));
  var tmp$ret$0 = add(this_0, fromInt(11));
  tmp.pf_1 = bitwiseAnd(tmp$ret$0, new Long(-1, 65535));
  return convertToInt(shiftRightUnsigned($this.pf_1, 48 - bits | 0));
}
function Companion_15() {
  Companion_instance_15 = this;
  this.og_1 = new Long(-554899859, 5);
  this.pg_1 = new Long(-1, 65535);
}
var Companion_instance_15;
function Companion_getInstance_15() {
  if (Companion_instance_15 == null)
    new Companion_15();
  return Companion_instance_15;
}
function JavaRandom(seed) {
  Companion_getInstance_15();
  this.pf_1 = bitwiseAnd(bitwiseXor(seed, new Long(-554899859, 5)), new Long(-1, 65535));
}
protoOf(JavaRandom).ic = function (bound) {
  // Inline function 'kotlin.require' call
  // Inline function 'kotlin.require' call
  if (!(bound > 0)) {
    var message = 'Failed requirement.';
    throw IllegalArgumentException_init_$Create$_0(toString_1(message));
  }
  var bits = next(this, 31);
  if ((bound & (bound - 1 | 0)) === 0)
    return convertToInt(shiftRight(multiply(numberToLong(bound), fromInt(bits)), 31));
  while (((bits - (bits % bound | 0) | 0) + (bound - 1 | 0) | 0) < 0)
    bits = next(this, 31);
  return bits % bound | 0;
};
protoOf(JavaRandom).kc = function () {
  var tmp0 = shiftLeft(fromInt(next(this, 26)), 27);
  // Inline function 'kotlin.Long.plus' call
  var other = next(this, 27);
  var tmp0_0 = add(tmp0, fromInt(other));
  // Inline function 'kotlin.Long.div' call
  var other_0 = toNumber(new Long(0, 2097152));
  return toNumber(tmp0_0) / other_0;
};
function Companion_16() {
  Companion_instance_16 = this;
  var tmp = this;
  // Inline function 'kotlin.collections.flatMap' call
  var tmp0 = get_entries_0();
  // Inline function 'kotlin.collections.flatMapTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    // Inline function 'kotlin.collections.flatMap' call
    var tmp0_0 = listOf_0([false, true]);
    // Inline function 'kotlin.collections.flatMapTo' call
    var destination_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_0 = tmp0_0.i();
    while (_iterator__ex2g4s_0.j()) {
      var element_0 = _iterator__ex2g4s_0.k();
      // Inline function 'kotlin.collections.map' call
      var this_0 = listOf_0([true, false]);
      // Inline function 'kotlin.collections.mapTo' call
      var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
      var _iterator__ex2g4s_1 = this_0.i();
      while (_iterator__ex2g4s_1.j()) {
        var item = _iterator__ex2g4s_1.k();
        var tmp$ret$0 = new Rules(element, element_0, item);
        destination_1.g(tmp$ret$0);
      }
      var list = destination_1;
      addAll(destination_0, list);
    }
    var list_0 = destination_0;
    addAll(destination, list_0);
  }
  tmp.sf_1 = destination;
  this.tf_1 = 'BRUTAL';
}
protoOf(Companion_16).uf = function (id) {
  var tmp;
  if (id === 'BRUTAL') {
    tmp = new Rules(VOID, VOID, false);
  } else {
    // Inline function 'kotlin.collections.find' call
    var tmp0 = this.sf_1;
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.i();
      while (_iterator__ex2g4s.j()) {
        var element = _iterator__ex2g4s.k();
        if (element.jg() === id) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    tmp = tmp$ret$1;
  }
  return tmp;
};
var Companion_instance_16;
function Companion_getInstance_16() {
  if (Companion_instance_16 == null)
    new Companion_16();
  return Companion_instance_16;
}
function Rules(level, strict, freeCell) {
  Companion_getInstance_16();
  level = level === VOID ? Level_NORMAL_getInstance() : level;
  strict = strict === VOID ? false : strict;
  freeCell = freeCell === VOID ? true : freeCell;
  this.be_1 = level;
  this.ce_1 = strict;
  this.de_1 = freeCell;
}
protoOf(Rules).jg = function () {
  return this.be_1.h1_1 + (this.ce_1 ? '-STRICT' : '') + (this.de_1 ? '' : '-NOCELL');
};
protoOf(Rules).qg = function (level, strict, freeCell) {
  return new Rules(level, strict, freeCell);
};
protoOf(Rules).rg = function (level, strict, freeCell, $super) {
  level = level === VOID ? this.be_1 : level;
  strict = strict === VOID ? this.ce_1 : strict;
  freeCell = freeCell === VOID ? this.de_1 : freeCell;
  return $super === VOID ? this.qg(level, strict, freeCell) : $super.qg.call(this, level, strict, freeCell);
};
protoOf(Rules).toString = function () {
  return 'Rules(level=' + this.be_1.toString() + ', strict=' + this.ce_1 + ', freeCell=' + this.de_1 + ')';
};
protoOf(Rules).hashCode = function () {
  var result = this.be_1.hashCode();
  result = imul_0(result, 31) + getBooleanHashCode(this.ce_1) | 0;
  result = imul_0(result, 31) + getBooleanHashCode(this.de_1) | 0;
  return result;
};
protoOf(Rules).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Rules))
    return false;
  if (!this.be_1.equals(other.be_1))
    return false;
  if (!(this.ce_1 === other.ce_1))
    return false;
  if (!(this.de_1 === other.de_1))
    return false;
  return true;
};
var Level_NORMAL_instance;
var Level_HARD_instance;
function values_0() {
  return [Level_NORMAL_getInstance(), Level_HARD_getInstance()];
}
function get_entries_0() {
  if ($ENTRIES_0 == null)
    $ENTRIES_0 = enumEntries(values_0());
  return $ENTRIES_0;
}
var Level_entriesInitialized;
function Level_initEntries() {
  if (Level_entriesInitialized)
    return Unit_instance;
  Level_entriesInitialized = true;
  Level_NORMAL_instance = new Level('NORMAL', 0);
  Level_HARD_instance = new Level('HARD', 1);
}
var $ENTRIES_0;
function Level(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function CasualPlayer() {
  this.kf_1 = 40;
  this.lf_1 = 3;
}
protoOf(CasualPlayer).mf = function (start) {
  var random = new JavaRandom(new Long(1, 0));
  var wins = 0;
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < 40)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp;
      if (CasualPlayer_instance.sg(start, random)) {
        wins = wins + 1 | 0;
        tmp = wins > 3;
      } else {
        tmp = false;
      }
      if (tmp)
        return false;
    }
     while (inductionVariable < 40);
  return true;
};
protoOf(CasualPlayer).sg = function (start, random) {
  var board = start;
  var seen = hashSetOf([Solver_instance.tg(start)]);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < 150)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (board.pe())
        return true;
      var tmp0 = Solver_instance.ne(board);
      var tmp2_map_this = board;
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(tmp0, 10));
      var _iterator__ex2g4s = tmp0.i();
      while (_iterator__ex2g4s.j()) {
        var item = _iterator__ex2g4s.k();
        var tmp$ret$0 = tmp2_map_this.ze(item);
        destination.g(tmp$ret$0);
      }
      // Inline function 'kotlin.collections.filter' call
      // Inline function 'kotlin.collections.filterTo' call
      var destination_0 = ArrayList_init_$Create$();
      var _iterator__ex2g4s_0 = destination.i();
      while (_iterator__ex2g4s_0.j()) {
        var element = _iterator__ex2g4s_0.k();
        if (!seen.z(Solver_instance.tg(element))) {
          destination_0.g(element);
        }
      }
      var tmp$ret$6;
      $l$block_0: {
        // Inline function 'kotlin.collections.minByOrNull' call
        var iterator = destination_0.i();
        if (!iterator.j()) {
          tmp$ret$6 = null;
          break $l$block_0;
        }
        var minElem = iterator.k();
        if (!iterator.j()) {
          tmp$ret$6 = minElem;
          break $l$block_0;
        }
        var it = minElem;
        var minValue = Solver_instance.ug(it) + 1.5 * random.kc();
        do {
          var e = iterator.k();
          var v = Solver_instance.ug(e) + 1.5 * random.kc();
          if (compareTo(minValue, v) > 0) {
            minElem = e;
            minValue = v;
          }
        }
         while (iterator.j());
        tmp$ret$6 = minElem;
      }
      var tmp0_elvis_lhs = tmp$ret$6;
      var tmp;
      if (tmp0_elvis_lhs == null) {
        return false;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      board = tmp;
      // Inline function 'kotlin.collections.plusAssign' call
      var element_0 = Solver_instance.tg(board);
      seen.g(element_0);
    }
     while (inductionVariable < 150);
  return false;
};
var CasualPlayer_instance;
function CasualPlayer_getInstance() {
  return CasualPlayer_instance;
}
function Level_NORMAL_getInstance() {
  Level_initEntries();
  return Level_NORMAL_instance;
}
function Level_HARD_getInstance() {
  Level_initEntries();
  return Level_HARD_instance;
}
function Node(board, parent, move, depth, order) {
  this.vg_1 = board;
  this.wg_1 = parent;
  this.xg_1 = move;
  this.yg_1 = depth;
  this.zg_1 = order;
  this.ah_1 = imul_0(4, Solver_instance.ug(this.vg_1)) + this.yg_1 | 0;
}
function mix($this, value) {
  var z = value + -1640531527 | 0;
  z = imul_0(z ^ (z >>> 16 | 0), -2048144789);
  z = imul_0(z ^ (z >>> 13 | 0), -1028477387);
  return z ^ (z >>> 16 | 0);
}
function Solver$solve$lambda(it) {
  return it.ah_1;
}
function Solver$solve$lambda_0(it) {
  return -it.zg_1 | 0;
}
function Solver$solve$lambda_1(it) {
  return it.wg_1;
}
function Solver$solve$lambda_2(it) {
  return it.xg_1;
}
function Solver() {
}
protoOf(Solver).bh = function (start, maxNodes) {
  var tmp = Solver$solve$lambda;
  var queue = new Heap(compareBy([tmp, Solver$solve$lambda_0]));
  var seen = hashSetOf([this.tg(start)]);
  queue.cb(new Node(start, null, null, 0, 0));
  var created = 1;
  var expanded = 0;
  $l$loop: while (true) {
    var tmp_0;
    if (queue.mg()) {
      var _unary__edvuaz = expanded;
      expanded = _unary__edvuaz + 1 | 0;
      tmp_0 = _unary__edvuaz < maxNodes;
    } else {
      tmp_0 = false;
    }
    if (!tmp_0) {
      break $l$loop;
    }
    var node = queue.ng();
    if (node.vg_1.pe()) {
      var tmp_1 = generateSequence(node, Solver$solve$lambda_1);
      return asReversed(toList_0(mapNotNull(tmp_1, Solver$solve$lambda_2)));
    }
    var _iterator__ex2g4s = this.ne(node.vg_1).i();
    while (_iterator__ex2g4s.j()) {
      var move = _iterator__ex2g4s.k();
      var next = node.vg_1.ze(move);
      if (seen.g(this.tg(next))) {
        var tmp_2 = node.yg_1 + 1 | 0;
        var _unary__edvuaz_0 = created;
        created = _unary__edvuaz_0 + 1 | 0;
        queue.cb(new Node(next, node, move, tmp_2, _unary__edvuaz_0));
      }
    }
  }
  return null;
};
protoOf(Solver).jf = function (start, maxNodes, $super) {
  maxNodes = maxNodes === VOID ? 500 : maxNodes;
  return $super === VOID ? this.bh(start, maxNodes) : $super.bh.call(this, start, maxNodes);
};
protoOf(Solver).ne = function (board) {
  // Inline function 'kotlin.collections.buildList' call
  // Inline function 'kotlin.collections.buildListInternal' call
  // Inline function 'kotlin.apply' call
  var this_0 = ArrayList_init_$Create$();
  var tmp0 = board.ee_1;
  var tmp$ret$1;
  $l$block: {
    // Inline function 'kotlin.collections.indexOfFirst' call
    var index = 0;
    var _iterator__ex2g4s = tmp0.i();
    while (_iterator__ex2g4s.j()) {
      var item = _iterator__ex2g4s.k();
      if (item.r()) {
        tmp$ret$1 = index;
        break $l$block;
      }
      index = index + 1 | 0;
    }
    tmp$ret$1 = -1;
  }
  var empty = tmp$ret$1;
  var inductionVariable = 0;
  if (inductionVariable <= 10)
    do {
      var from = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var inductionVariable_0 = 1;
      var last = board.te(from);
      if (inductionVariable_0 <= last)
        do {
          var count = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var inductionVariable_1 = 0;
          if (inductionVariable_1 <= 10)
            $l$loop: do {
              var to = inductionVariable_1;
              inductionVariable_1 = inductionVariable_1 + 1 | 0;
              if (to < 10 && board.ee_1.q(to).r()) {
                var wholeColumn = from < 10 && count === board.ee_1.q(from).l();
                if (!(to === empty) || wholeColumn)
                  continue $l$loop;
              }
              var move = new Move(from, to, count);
              if (board.ue(move)) {
                this_0.g(move);
              }
            }
             while (inductionVariable_1 <= 10);
        }
         while (!(count === last));
    }
     while (inductionVariable <= 10);
  return this_0.l3();
};
protoOf(Solver).qe = function (start) {
  var seen = hashSetOf([this.tg(start)]);
  var queue = ArrayDeque_init_$Create$_0(listOf(start));
  $l$loop: while (true) {
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!!queue.r()) {
      break $l$loop;
    }
    var board = queue.b9();
    var _iterator__ex2g4s = this.ne(board).i();
    while (_iterator__ex2g4s.j()) {
      var move = _iterator__ex2g4s.k();
      var next = board.ze(move);
      if (next.pe() || !next.ue(new Move(move.we_1, move.ve_1, move.xe_1)))
        return false;
      if (seen.g(this.tg(next))) {
        // Inline function 'kotlin.collections.plusAssign' call
        queue.g(next);
      }
    }
    if (seen.l() > 500)
      return false;
  }
  return true;
};
protoOf(Solver).ug = function (board) {
  var tmp;
  var tmp_0 = board.fe_1;
  if ((tmp_0 == null ? null : new Card(tmp_0)) == null) {
    tmp = 0;
  } else {
    tmp = 2;
  }
  var total = tmp;
  var _iterator__ex2g4s = board.ee_1.i();
  $l$loop: while (_iterator__ex2g4s.j()) {
    var cards = _iterator__ex2g4s.k();
    if (cards.r())
      continue $l$loop;
    var goesFirst = _Card___get_isPicture__impl__27mo0u(cards.q(0).ae_1) ? !board.ge_1.ce_1 || _Card___get_rank__impl__u5fbgc(cards.q(0).ae_1) === 11 : _Card___get_rank__impl__u5fbgc(cards.q(0).ae_1) === 10;
    if (!goesFirst) {
      total = total + 1 | 0;
    }
    var inductionVariable = 1;
    var last = cards.l();
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!Card__stacksOn_impl_jh39rh(cards.q(i).ae_1, cards.q(i - 1 | 0).ae_1, board.ge_1.ce_1))
          total = total + 2 | 0;
      }
       while (inductionVariable < last);
  }
  var tmp_1 = total;
  var tmp0 = board.ee_1;
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.count' call
    var tmp_2;
    if (isInterface(tmp0, Collection)) {
      tmp_2 = tmp0.r();
    } else {
      tmp_2 = false;
    }
    if (tmp_2) {
      tmp$ret$0 = 0;
      break $l$block;
    }
    var count = 0;
    var _iterator__ex2g4s_0 = tmp0.i();
    while (_iterator__ex2g4s_0.j()) {
      var element = _iterator__ex2g4s_0.k();
      // Inline function 'kotlin.collections.isNotEmpty' call
      if (!element.r()) {
        count = count + 1 | 0;
        checkCountOverflow(count);
      }
    }
    tmp$ret$0 = count;
  }
  // Inline function 'kotlin.comparisons.maxOf' call
  var b = tmp$ret$0 - 8 | 0;
  return tmp_1 + Math.max(0, b) | 0;
};
protoOf(Solver).tg = function (board) {
  var tmp0_safe_receiver = board.fe_1;
  var tmp;
  var tmp_0 = tmp0_safe_receiver;
  if ((tmp_0 == null ? null : new Card(tmp_0)) == null) {
    tmp = null;
  } else {
    tmp = _Card___get_id__impl__xft0kt(tmp0_safe_receiver);
  }
  var tmp1_elvis_lhs = tmp;
  var a = mix(this, (tmp1_elvis_lhs == null ? -1 : tmp1_elvis_lhs) + 1 | 0);
  var b = mix(this, a + 1 | 0);
  var _iterator__ex2g4s = board.ee_1.i();
  while (_iterator__ex2g4s.j()) {
    var cards = _iterator__ex2g4s.k();
    var h = 7;
    var k = 11;
    var _iterator__ex2g4s_0 = cards.i();
    while (_iterator__ex2g4s_0.j()) {
      var card = _iterator__ex2g4s_0.k().ae_1;
      h = mix(this, (imul_0(h, 41) + _Card___get_id__impl__xft0kt(card) | 0) + 1 | 0);
      k = mix(this, (imul_0(k, 43) + _Card___get_id__impl__xft0kt(card) | 0) + 1 | 0);
    }
    a = a + h | 0;
    b = b + k | 0;
  }
  return bitwiseOr(shiftLeft(fromInt(a), 32), bitwiseAnd(fromInt(b), new Long(-1, 0)));
};
var Solver_instance;
function Solver_getInstance() {
  return Solver_instance;
}
function result($this, text) {
  var f = split(text, [':']);
  var tmp;
  var containsArg = f.l();
  if (!(4 <= containsArg ? containsArg <= 5 : false)) {
    tmp = true;
  } else {
    tmp = !listOf_0(['w', 'l']).z(f.q(0));
  }
  if (tmp)
    return null;
  var tmp_0;
  if (f.q(1) === '?') {
    tmp_0 = null;
  } else {
    var tmp0_safe_receiver = toDoubleOrNull(f.q(1));
    var tmp_1;
    if (tmp0_safe_receiver == null) {
      tmp_1 = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_2;
      if (isFinite(tmp0_safe_receiver)) {
        tmp_2 = tmp0_safe_receiver;
      } else {
        tmp_2 = null;
      }
      tmp_1 = tmp_2;
    }
    var tmp1_elvis_lhs = tmp_1;
    var tmp_3;
    if (tmp1_elvis_lhs == null) {
      return null;
    } else {
      tmp_3 = tmp1_elvis_lhs;
    }
    tmp_0 = tmp_3;
  }
  var seconds = tmp_0;
  var tmp_4 = f.q(0) === 'w';
  var tmp2_elvis_lhs = toIntOrNull(f.q(2));
  var tmp_5;
  if (tmp2_elvis_lhs == null) {
    return null;
  } else {
    tmp_5 = tmp2_elvis_lhs;
  }
  var tmp_6 = tmp_5;
  var tmp3_elvis_lhs = toIntOrNull(f.q(3));
  var tmp_7;
  if (tmp3_elvis_lhs == null) {
    return null;
  } else {
    tmp_7 = tmp3_elvis_lhs;
  }
  var tmp_8 = tmp_7;
  var tmp4_safe_receiver = getOrNull_0(f, 4);
  return new Result(tmp_4, seconds, tmp_6, tmp_8, tmp4_safe_receiver == null ? null : toIntOrNull(tmp4_safe_receiver));
}
function _get_won__e6jc8r($this) {
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = $this.dh_1;
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    if (element.eh_1) {
      destination.g(element);
    }
  }
  return destination;
}
function _get_times__axs3p1($this) {
  // Inline function 'kotlin.collections.mapNotNull' call
  var tmp0 = _get_won__e6jc8r($this);
  // Inline function 'kotlin.collections.mapNotNullTo' call
  var destination = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s = tmp0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    var tmp0_safe_receiver = element.fh_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      destination.g(tmp0_safe_receiver);
    }
  }
  return destination;
}
function share($this, test) {
  var tmp;
  if ($this.dh_1.r()) {
    tmp = null;
  } else {
    var tmp0 = $this.dh_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.count' call
      var tmp_0;
      if (isInterface(tmp0, Collection)) {
        tmp_0 = tmp0.r();
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$0 = 0;
        break $l$block;
      }
      var count = 0;
      var _iterator__ex2g4s = tmp0.i();
      while (_iterator__ex2g4s.j()) {
        var element = _iterator__ex2g4s.k();
        if (test(element)) {
          count = count + 1 | 0;
          checkCountOverflow(count);
        }
      }
      tmp$ret$0 = count;
    }
    tmp = tmp$ret$0 / $this.dh_1.l();
  }
  return tmp;
}
function averageOrNull($this, _this__u8e3s4) {
  return _this__u8e3s4.r() ? null : average(_this__u8e3s4);
}
function Companion_17() {
  this.jh_1 = 5;
}
protoOf(Companion_17).rf = function (text) {
  var parts = split(text, [';']);
  if (!(parts.l() === 3) || !(parts.q(0) === '1'))
    return new Stats();
  // Inline function 'kotlin.collections.mapNotNull' call
  var tmp0 = split(parts.q(2), [',']);
  // Inline function 'kotlin.collections.mapNotNullTo' call
  var destination = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s = tmp0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    var tmp0_safe_receiver = result(this, element);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      destination.g(tmp0_safe_receiver);
    }
  }
  var tmp = destination;
  var tmp0_elvis_lhs = toIntOrNull(parts.q(1));
  return new Stats(tmp, tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs);
};
var Companion_instance_17;
function Companion_getInstance_17() {
  return Companion_instance_17;
}
function Stats$_get_winShare_$lambda_imq5oi(it) {
  return it.eh_1;
}
function Stats$_get_resetShare_$lambda_wrrru3(it) {
  return it.hh_1 > 0;
}
function Stats$encode$lambda(it) {
  var tmp = it.eh_1 ? 'w' : 'l';
  var tmp0_elvis_lhs = it.fh_1;
  var tmp_0 = tmp + ':' + toString_1(tmp0_elvis_lhs == null ? '?' : tmp0_elvis_lhs) + ':' + it.gh_1 + ':' + it.hh_1;
  var tmp1_safe_receiver = it.ih_1;
  var tmp_1;
  if (tmp1_safe_receiver == null) {
    tmp_1 = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp_1 = ':' + tmp1_safe_receiver;
  }
  var tmp2_elvis_lhs = tmp_1;
  return tmp_0 + (tmp2_elvis_lhs == null ? '' : tmp2_elvis_lhs);
}
function Stats(results, earlierWins) {
  results = results === VOID ? emptyList() : results;
  earlierWins = earlierWins === VOID ? 0 : earlierWins;
  this.ch_1 = earlierWins;
  this.dh_1 = toMutableList_0(results);
}
protoOf(Stats).kh = function (game) {
  var tmp0 = this.dh_1;
  // Inline function 'kotlin.collections.plusAssign' call
  var element = new Result(game.pe(), game.zf_1, game.cg(), game.ag_1, game.dg());
  tmp0.g(element);
};
protoOf(Stats).v2 = function () {
  this.dh_1.v2();
  this.ch_1 = 0;
};
protoOf(Stats).lh = function () {
  return this.dh_1.l() + this.ch_1 | 0;
};
protoOf(Stats).mh = function () {
  return _get_won__e6jc8r(this).l() + this.ch_1 | 0;
};
protoOf(Stats).nh = function () {
  return share(this, Stats$_get_winShare_$lambda_imq5oi);
};
protoOf(Stats).oh = function () {
  return share(this, Stats$_get_resetShare_$lambda_wrrru3);
};
protoOf(Stats).ph = function () {
  return minOrNull(_get_times__axs3p1(this));
};
protoOf(Stats).qh = function () {
  return averageOrNull(this, _get_times__axs3p1(this));
};
protoOf(Stats).rh = function () {
  return averageOrNull(this, takeLast(_get_times__axs3p1(this), 5));
};
protoOf(Stats).sh = function () {
  // Inline function 'kotlin.collections.sumOf' call
  var sum = 0;
  var _iterator__ex2g4s = this.dh_1.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    var tmp = sum;
    var tmp0_elvis_lhs = element.fh_1;
    sum = tmp + (tmp0_elvis_lhs == null ? 0.0 : tmp0_elvis_lhs);
  }
  return sum;
};
protoOf(Stats).th = function () {
  var tmp0 = _get_won__e6jc8r(this);
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.minOfOrNull' call
    var iterator = tmp0.i();
    if (!iterator.j()) {
      tmp$ret$0 = null;
      break $l$block;
    }
    var minValue = iterator.k().gh_1;
    while (iterator.j()) {
      var v = iterator.k().gh_1;
      if (compareTo(minValue, v) > 0) {
        minValue = v;
      }
    }
    tmp$ret$0 = minValue;
  }
  return tmp$ret$0;
};
protoOf(Stats).uh = function () {
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = _get_won__e6jc8r(this);
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    if (!(element.ih_1 == null)) {
      destination.g(element);
    }
  }
  // Inline function 'kotlin.let' call
  var tmp;
  if (destination.r()) {
    tmp = null;
  } else {
    var tmp$ret$3;
    $l$block: {
      // Inline function 'kotlin.collections.count' call
      var tmp_0;
      if (isInterface(destination, Collection)) {
        tmp_0 = destination.r();
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$3 = 0;
        break $l$block;
      }
      var count = 0;
      var _iterator__ex2g4s_0 = destination.i();
      while (_iterator__ex2g4s_0.j()) {
        var element_0 = _iterator__ex2g4s_0.k();
        if (element_0.gh_1 <= ensureNotNull(element_0.ih_1)) {
          count = count + 1 | 0;
          checkCountOverflow(count);
        }
      }
      tmp$ret$3 = count;
    }
    tmp = tmp$ret$3 / destination.l();
  }
  return tmp;
};
protoOf(Stats).vh = function () {
  var tmp0 = this.dh_1;
  var tmp$ret$0;
  $l$block_1: {
    // Inline function 'kotlin.collections.takeLastWhile' call
    if (tmp0.r()) {
      tmp$ret$0 = emptyList();
      break $l$block_1;
    }
    var iterator = tmp0.s(tmp0.l());
    while (iterator.q2()) {
      if (!iterator.s2().eh_1) {
        iterator.k();
        var expectedSize = tmp0.l() - iterator.r2() | 0;
        if (expectedSize === 0) {
          tmp$ret$0 = emptyList();
          break $l$block_1;
        }
        // Inline function 'kotlin.apply' call
        var this_0 = ArrayList_init_$Create$_0(expectedSize);
        while (iterator.j()) {
          this_0.g(iterator.k());
        }
        tmp$ret$0 = this_0;
        break $l$block_1;
      }
    }
    tmp$ret$0 = toList(tmp0);
  }
  return tmp$ret$0.l();
};
protoOf(Stats).wh = function () {
  var run = 0;
  var tmp0 = this.dh_1;
  var tmp$ret$0;
  $l$block: {
    // Inline function 'kotlin.collections.maxOfOrNull' call
    var iterator = tmp0.i();
    if (!iterator.j()) {
      tmp$ret$0 = null;
      break $l$block;
    }
    run = iterator.k().eh_1 ? run + 1 | 0 : 0;
    var maxValue = run;
    while (iterator.j()) {
      run = iterator.k().eh_1 ? run + 1 | 0 : 0;
      var v = run;
      if (compareTo(maxValue, v) < 0) {
        maxValue = v;
      }
    }
    tmp$ret$0 = maxValue;
  }
  var tmp0_elvis_lhs = tmp$ret$0;
  return tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs;
};
protoOf(Stats).ig = function () {
  var tmp = '1;' + this.ch_1 + ';';
  return tmp + joinToString_0(this.dh_1, ',', VOID, VOID, VOID, VOID, Stats$encode$lambda);
};
function Result(won, seconds, moves, restarts, target) {
  target = target === VOID ? null : target;
  this.eh_1 = won;
  this.fh_1 = seconds;
  this.gh_1 = moves;
  this.hh_1 = restarts;
  this.ih_1 = target;
}
protoOf(Result).toString = function () {
  return 'Result(won=' + this.eh_1 + ', seconds=' + this.fh_1 + ', moves=' + this.gh_1 + ', restarts=' + this.hh_1 + ', target=' + this.ih_1 + ')';
};
protoOf(Result).hashCode = function () {
  var result = getBooleanHashCode(this.eh_1);
  result = imul_0(result, 31) + (this.fh_1 == null ? 0 : getNumberHashCode(this.fh_1)) | 0;
  result = imul_0(result, 31) + this.gh_1 | 0;
  result = imul_0(result, 31) + this.hh_1 | 0;
  result = imul_0(result, 31) + (this.ih_1 == null ? 0 : this.ih_1) | 0;
  return result;
};
protoOf(Result).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Result))
    return false;
  if (!(this.eh_1 === other.eh_1))
    return false;
  if (!equals(this.fh_1, other.fh_1))
    return false;
  if (!(this.gh_1 === other.gh_1))
    return false;
  if (!(this.hh_1 === other.hh_1))
    return false;
  if (!(this.ih_1 == other.ih_1))
    return false;
  return true;
};
var Sound_DEAL_instance;
var Sound_LIFT_instance;
var Sound_PLACE_instance;
var Sound_DENY_instance;
var Sound_CLICK_instance;
var Sound_STACK_instance;
var Sound_WIN_instance;
var Sound_SHATTER_instance;
function Companion_18() {
  this.xh_1 = 22050;
}
var Companion_instance_18;
function Companion_getInstance_18() {
  return Companion_instance_18;
}
function values_1() {
  return [Sound_DEAL_getInstance(), Sound_LIFT_getInstance(), Sound_PLACE_getInstance(), Sound_DENY_getInstance(), Sound_CLICK_getInstance(), Sound_STACK_getInstance(), Sound_WIN_getInstance(), Sound_SHATTER_getInstance()];
}
function get_entries_1() {
  if ($ENTRIES_1 == null)
    $ENTRIES_1 = enumEntries(values_1());
  return $ENTRIES_1;
}
function Sound$lambda() {
  return Sound$lambda$lambda;
}
function invoke$tone(t, times) {
  // Inline function 'kotlin.math.sin' call
  var x = 2 * 3.141592653589793 * 440 * times * t;
  return Math.sin(x);
}
function Sound$lambda$lambda(t) {
  return 0.32 * invoke$tone(t, 1) * fade(t, 0.045) + 0.12 * invoke$tone(t, 2) * fade(t, 0.025) + 0.05 * invoke$tone(t, 4) * fade(t, 0.012);
}
function Sound$lambda_0() {
  var tone = sweep(Sound$lambda$lambda_0);
  return Sound$lambda$lambda_1(tone);
}
function Sound$lambda$lambda_0(t) {
  return 420 + 5000 * t;
}
function Sound$lambda$lambda_1($tone) {
  return function (t) {
    return 0.35 * triangle($tone(t)) * fade(t, 0.025);
  };
}
function Sound$lambda_1() {
  var thump = sweep(Sound$lambda$lambda_2);
  var noise_0 = noise(0.5);
  return Sound$lambda$lambda_3(thump, noise_0);
}
function Sound$lambda$lambda_2(t) {
  // Inline function 'kotlin.math.exp' call
  var x = -t * 50;
  return 90 + 160 * Math.exp(x);
}
function Sound$lambda$lambda_3($thump, $noise) {
  return function (t) {
    // Inline function 'kotlin.math.sin' call
    var x = 2 * 3.141592653589793 * $thump(t);
    return 0.8 * Math.sin(x) * fade(t, 0.035) + 0.3 * $noise() * fade(t, 0.008);
  };
}
function Sound$lambda_2() {
  var tone = sweep(Sound$lambda$lambda_4);
  return Sound$lambda$lambda_5(tone);
}
function Sound$lambda$lambda_4(t) {
  return t < 0.09 ? 155.0 : 116.0;
}
function Sound$lambda$lambda_5($tone) {
  return function (t) {
    return 0.22 * square($tone(t)) * fade(t % 0.09, 0.06);
  };
}
function Sound$lambda_3() {
  var tone = sweep(Sound$lambda$lambda_6);
  return Sound$lambda$lambda_7(tone);
}
function Sound$lambda$lambda_6(t) {
  return t < 0.02 ? 880.0 : 1320.0;
}
function Sound$lambda$lambda_7($tone) {
  return function (t) {
    return 0.2 * square($tone(t)) * fade(t, 0.018);
  };
}
function Sound$lambda_4() {
  var boom = sweep(Sound$lambda$lambda_8);
  var notes = arpeggio(listOf_0([440.0, 554.37, 659.26, 880.0]), 0.06, 0.22);
  return Sound$lambda$lambda_9(boom, notes);
}
function Sound$lambda$lambda_8(t) {
  // Inline function 'kotlin.math.exp' call
  var x = -t * 9;
  return 45 + 130 * Math.exp(x);
}
function Sound$lambda$lambda_9($boom, $notes) {
  return function (t) {
    // Inline function 'kotlin.math.sin' call
    var x = 2 * 3.141592653589793 * $boom(t);
    return 0.5 * Math.sin(x) * fade(t, 0.2) + 0.3 * $notes(t);
  };
}
function Sound$lambda_5() {
  var chords = listOf_0([listOf_0([174.61, 349.23, 440.0, 523.25]), listOf_0([196.0, 392.0, 493.88, 587.33]), listOf_0([164.81, 392.0, 493.88, 659.26]), listOf_0([220.0, 440.0, 659.26, 880.0])]);
  var dry = arpeggio(flatten(chords), 0.11, 0.35);
  var echo = arpeggio(flatten(chords), 0.11, 0.35);
  return Sound$lambda$lambda_10(dry, echo);
}
function Sound$lambda$lambda_10($dry, $echo) {
  return function (t) {
    return 0.34 * $dry(t) + 0.14 * (t > 0.165 ? $echo(t - 0.165) : 0.0);
  };
}
function Sound$lambda_6() {
  var noise_0 = noise(0.7);
  var random = Random_0(5);
  // Inline function 'kotlin.collections.List' call
  // Inline function 'kotlin.collections.MutableList' call
  var list = ArrayList_init_$Create$_0(46);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < 46)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp;
      if (index < 6) {
        tmp = index * 0.06;
      } else {
        // Inline function 'kotlin.math.pow' call
        var this_0 = random.kc();
        tmp = 0.4 + 0.9 * Math.pow(this_0, 1.8);
      }
      var at = tmp;
      var tmp$ret$1 = new Triple(at, 1900 + 4200 * random.kc(), 0.02 + 0.07 * random.kc());
      list.g(tmp$ret$1);
    }
     while (inductionVariable < 46);
  var splinters = list;
  var tune = arpeggio(listOf_0([440.0, 392.0, 349.23, 329.63, 220.0]), 0.24, 0.4);
  return Sound$lambda$lambda_11(splinters, noise_0, tune);
}
function Sound$lambda$lambda_11($splinters, $noise, $tune) {
  return function (t) {
    var glass = 0.0;
    var _iterator__ex2g4s = $splinters.i();
    while (_iterator__ex2g4s.j()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.k();
      var at = _destruct__k2r9zo.z6();
      var pitch = _destruct__k2r9zo.a7();
      var ring = _destruct__k2r9zo.zd();
      if (t > at && t < at + 6 * ring) {
        var tmp = glass;
        // Inline function 'kotlin.math.sin' call
        var x = 2 * 3.141592653589793 * pitch * (t - at);
        glass = tmp + Math.sin(x) * fade(t - at, ring);
      }
    }
    var cracks = $noise() * (fade(t, 0.015) + (t > 0.4 ? fade(t - 0.4, 0.07) : 0.0));
    return 0.09 * glass + 0.4 * cracks + 0.3 * (t > 0.8 ? $tune(t - 0.8) : 0.0);
  };
}
var Sound_entriesInitialized;
function Sound_initEntries() {
  if (Sound_entriesInitialized)
    return Unit_instance;
  Sound_entriesInitialized = true;
  var tmp = SoundGroup_CARDS_getInstance();
  Sound_DEAL_instance = new Sound('DEAL', 0, tmp, 0.18, Sound$lambda);
  var tmp_0 = SoundGroup_CARDS_getInstance();
  Sound_LIFT_instance = new Sound('LIFT', 1, tmp_0, 0.07, Sound$lambda_0);
  var tmp_1 = SoundGroup_CARDS_getInstance();
  Sound_PLACE_instance = new Sound('PLACE', 2, tmp_1, 0.12, Sound$lambda_1);
  var tmp_2 = SoundGroup_CARDS_getInstance();
  Sound_DENY_instance = new Sound('DENY', 3, tmp_2, 0.2, Sound$lambda_2);
  var tmp_3 = SoundGroup_BUTTONS_getInstance();
  Sound_CLICK_instance = new Sound('CLICK', 4, tmp_3, 0.06, Sound$lambda_3);
  var tmp_4 = SoundGroup_FANFARE_getInstance();
  Sound_STACK_instance = new Sound('STACK', 5, tmp_4, 0.9, Sound$lambda_4);
  var tmp_5 = SoundGroup_FANFARE_getInstance();
  Sound_WIN_instance = new Sound('WIN', 6, tmp_5, 3.2, Sound$lambda_5);
  var tmp_6 = SoundGroup_FANFARE_getInstance();
  Sound_SHATTER_instance = new Sound('SHATTER', 7, tmp_6, 3.0, Sound$lambda_6);
}
var $ENTRIES_1;
function Sound(name, ordinal, group, length, voice) {
  Enum.call(this, name, ordinal);
  this.ai_1 = group;
  this.bi_1 = length;
  this.ci_1 = voice;
}
protoOf(Sound).di = function () {
  var wave = this.ci_1();
  var count = numberToInt(this.bi_1 * 22050);
  var tmp = 0;
  var tmp_0 = new Int16Array(count);
  while (tmp < count) {
    var tmp_1 = tmp;
    var tmp2 = tmp_1 / (22050 * 0.002);
    // Inline function 'kotlin.comparisons.minOf' call
    var c = ((count - 1 | 0) - tmp_1 | 0) / (22050 * 0.01);
    var edge = Math.min(1.0, tmp2, c);
    tmp_0[tmp_1] = toShort(numberToInt(coerceIn_0(wave(tmp_1 / 22050), -1.0, 1.0) * edge * 32767));
    tmp = tmp + 1 | 0;
  }
  return tmp_0;
};
var SoundGroup_CARDS_instance;
var SoundGroup_BUTTONS_instance;
var SoundGroup_FANFARE_instance;
function values_2() {
  return [SoundGroup_CARDS_getInstance(), SoundGroup_BUTTONS_getInstance(), SoundGroup_FANFARE_getInstance()];
}
function get_entries_2() {
  if ($ENTRIES_2 == null)
    $ENTRIES_2 = enumEntries(values_2());
  return $ENTRIES_2;
}
var SoundGroup_entriesInitialized;
function SoundGroup_initEntries() {
  if (SoundGroup_entriesInitialized)
    return Unit_instance;
  SoundGroup_entriesInitialized = true;
  SoundGroup_CARDS_instance = new SoundGroup('CARDS', 0);
  SoundGroup_BUTTONS_instance = new SoundGroup('BUTTONS', 1);
  SoundGroup_FANFARE_instance = new SoundGroup('FANFARE', 2);
}
var $ENTRIES_2;
function SoundGroup(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function fade(t, ring) {
  // Inline function 'kotlin.math.exp' call
  var x = -t / ring;
  return Math.exp(x);
}
function sweep(pitch) {
  var phase = {_v: 0.0};
  return sweep$lambda(phase, pitch);
}
function triangle(phase) {
  // Inline function 'kotlin.math.abs' call
  var x = phase % 1 - 0.5;
  return 4 * Math.abs(x) - 1;
}
function noise(open) {
  var random = Random_0(1);
  var level = {_v: 0.0};
  return noise$lambda(level, random, open);
}
function square(phase) {
  return phase % 1 < 0.5 ? 1.0 : -1.0;
}
function arpeggio(pitches, step, ring) {
  var level = {_v: 0.0};
  return arpeggio$lambda(pitches, step, ring, level);
}
function saw(phase) {
  return 2 * (phase % 1) - 1;
}
function DealTune() {
  DealTune_instance = this;
  this.ei_1 = 0.035;
  this.fi_1 = listOf_0([listOf_0([-12, -9, -5, 0, 3, 7, 12]), listOf_0([-12, -9, -4, 0, 3, 8, 12]), listOf_0([-9, -5, -2, 3, 7, 10, 7]), listOf_0([-10, -7, -2, 2, 5, 10, 5])]);
  this.gi_1 = listOf_0([0, 1, 2, 3, 4, 5, 6, 5, 4, 3]);
}
protoOf(DealTune).hi = function (row, column) {
  // Inline function 'kotlin.math.pow' call
  var x = this.fi_1.q(row % this.fi_1.l() | 0).q(this.gi_1.q(column % this.gi_1.l() | 0)) / 12.0;
  return Math.pow(2.0, x);
};
var DealTune_instance;
function DealTune_getInstance() {
  if (DealTune_instance == null)
    new DealTune();
  return DealTune_instance;
}
function sweep$lambda($phase, $pitch) {
  return function (t) {
    $phase._v = $phase._v + $pitch(t) / 22050;
    return $phase._v;
  };
}
function noise$lambda($level, $random, $open) {
  return function () {
    $level._v = $level._v + ($random.lc(-1.0, 1.0) - $level._v) * $open;
    return $level._v;
  };
}
function arpeggio$lambda($pitches, $step, $ring, $level) {
  return function (t) {
    var sum = 0.0;
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s = $pitches.i();
    while (_iterator__ex2g4s.j()) {
      var item = _iterator__ex2g4s.k();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var age = t - checkIndexOverflow(_unary__edvuaz) * $step;
      if (age > 0 && age < $ring * 6)
        sum = sum + (saw(age * item * 1.004) + saw(age * item * 0.996)) / 2 * fade(age, $ring);
    }
    $level._v = $level._v + (sum - $level._v) * 0.25;
    return $level._v;
  };
}
function Sound_DEAL_getInstance() {
  Sound_initEntries();
  return Sound_DEAL_instance;
}
function Sound_LIFT_getInstance() {
  Sound_initEntries();
  return Sound_LIFT_instance;
}
function Sound_PLACE_getInstance() {
  Sound_initEntries();
  return Sound_PLACE_instance;
}
function Sound_DENY_getInstance() {
  Sound_initEntries();
  return Sound_DENY_instance;
}
function Sound_CLICK_getInstance() {
  Sound_initEntries();
  return Sound_CLICK_instance;
}
function Sound_STACK_getInstance() {
  Sound_initEntries();
  return Sound_STACK_instance;
}
function Sound_WIN_getInstance() {
  Sound_initEntries();
  return Sound_WIN_instance;
}
function Sound_SHATTER_getInstance() {
  Sound_initEntries();
  return Sound_SHATTER_instance;
}
function SoundGroup_CARDS_getInstance() {
  SoundGroup_initEntries();
  return SoundGroup_CARDS_instance;
}
function SoundGroup_BUTTONS_getInstance() {
  SoundGroup_initEntries();
  return SoundGroup_BUTTONS_instance;
}
function SoundGroup_FANFARE_getInstance() {
  SoundGroup_initEntries();
  return SoundGroup_FANFARE_instance;
}
function card(_this__u8e3s4, card, x, y, w, h, time, visible) {
  visible = visible === VOID ? h : visible;
  if (_Card___get_isPicture__impl__27mo0u(card)) {
    portraitCard(_this__u8e3s4, card, x, y, w, h, time + _Card___get_id__impl__xft0kt(card) * 1.37, visible);
  } else {
    var covered = visible < h * 0.8;
    var tmp = to(new Card(card), covered);
    _this__u8e3s4.ii(tmp, x, y, w, h, card$lambda(_this__u8e3s4, card, w, h, covered));
  }
}
function finishedSet(_this__u8e3s4, suit, x, y, w, h) {
  var color = Colors_instance.zi(suit).x6_1;
  var b = w * 0.04;
  _this__u8e3s4.aj(x, y, w, h, w * 0.08, -16317926);
  neon(_this__u8e3s4, x + 2 * b, y + 2 * b, w - 4 * b, h - 4 * b, w * 0.06, w * 0.03, color);
  var size = w * 0.5;
  var sx = x + (w - size) / 2;
  var sy = y + (h - size) / 2;
  _this__u8e3s4.bj(get_shape(suit), sx - w * 0.03, sy, size, alpha(-41816, 128));
  _this__u8e3s4.bj(get_shape(suit), sx + w * 0.03, sy, size, alpha(-12717313, 128));
  _this__u8e3s4.bj(get_shape(suit), sx, sy, size, color);
}
function cardBack(_this__u8e3s4, x, y, w, h) {
  var r = w * 0.08;
  var b = w * 0.025;
  _this__u8e3s4.aj(x, y, w, h, r, -16317926);
  _this__u8e3s4.cj(x + b, y + b, w - 2 * b, h - 2 * b, r, -11922855, -16055264);
  var sun = w * 0.56;
  var top = y + h * 0.22;
  _this__u8e3s4.cj(x + (w - sun) / 2, top, sun, sun, sun / 2, -14003, -1035892);
  var inductionVariable = 0;
  if (inductionVariable <= 3)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var cut = top + sun * (0.45 + i * 0.13);
      _this__u8e3s4.aj(x + (w - sun) / 2, cut, sun, sun * (0.025 + i * 0.012), 0.0, mix_0(-11922855, -16055264, (cut - y) / h));
    }
     while (inductionVariable <= 3);
  var inductionVariable_0 = 0;
  if (inductionVariable_0 <= 3)
    do {
      var i_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      _this__u8e3s4.aj(x + 3 * b, y + h * (0.66 + i_0 * (0.05 + i_0 * 0.01)), w - 6 * b, b * 0.7, 0.0, -12717313);
    }
     while (inductionVariable_0 <= 3);
  _this__u8e3s4.dj(x + 2.5 * b, y + 2.5 * b, w - 5 * b, h - 5 * b, r * 0.8, b, -41816);
}
function numberCard(_this__u8e3s4, card, x, y, w, h, covered) {
  var suit = _Card___get_suit__impl__austad(card);
  var ink = suit.df_1 ? -41816 : -12717313;
  var r = w * 0.08;
  _this__u8e3s4.aj(x, y, w, h, r, -16317926);
  var b = w * 0.025;
  _this__u8e3s4.cj(x + b, y + b, w - 2 * b, h - 2 * b, r, -14872256, -15594965);
  _this__u8e3s4.dj(x + 2 * b, y + 2 * b, w - 4 * b, h - 4 * b, r * 0.8, b, ink);
  _this__u8e3s4.ej(_Card___get_label__impl__c21b8e(card), x + w * 0.11, y + w * 0.5, w * 0.74, alpha(ink, 112));
  _this__u8e3s4.ej(_Card___get_label__impl__c21b8e(card), x + w * 0.08, y + w * 0.5, w * 0.74, ink);
  _this__u8e3s4.bj(get_shape(suit), x + w * 0.71, y + w * 0.16, w * 0.2, ink);
  if (covered)
    return Unit_instance;
  var size = w * (_Card___get_rank__impl__u5fbgc(card) > 8 ? 0.185 : 0.22);
  var top = y + w * 0.59;
  var span = w * 0.82 - size;
  var _iterator__ex2g4s = pips(_Card___get_rank__impl__u5fbgc(card)).i();
  while (_iterator__ex2g4s.j()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.k();
    var across = _destruct__k2r9zo.z6();
    var down = _destruct__k2r9zo.a7();
    var cx = x + w * (0.5 + 0.27 * across);
    var cy = top + size / 2 + span * down;
    var draw = numberCard$lambda(_this__u8e3s4, suit, cx, size, cy, ink);
    if (down > 0.5) {
      _this__u8e3s4.fj(cx, cy, 180.0, 1.0, draw);
    } else
      draw();
  }
}
function pips(rank) {
  var sides;
  switch (rank) {
    case 5:
      sides = listOf_0([0.0, 1.0]);
      break;
    case 6:
    case 7:
    case 8:
      sides = listOf_0([0.0, 0.5, 1.0]);
      break;
    default:
      sides = listOf_0([0.0, 1 / 3.0, 2 / 3.0, 1.0]);
      break;
  }
  var middle;
  switch (rank) {
    case 5:
    case 9:
      middle = listOf(0.5);
      break;
    case 7:
      middle = listOf(0.25);
      break;
    case 8:
      middle = listOf_0([0.25, 0.75]);
      break;
    case 10:
      middle = listOf_0([1 / 6.0, 5 / 6.0]);
      break;
    default:
      middle = emptyList();
      break;
  }
  // Inline function 'kotlin.collections.flatMap' call
  var tmp0 = sides;
  // Inline function 'kotlin.collections.flatMapTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = tmp0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    var list = listOf_0([to(-1.0, element), to(1.0, element)]);
    addAll(destination, list);
  }
  var tmp = destination;
  // Inline function 'kotlin.collections.map' call
  var this_0 = middle;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s_0 = this_0.i();
  while (_iterator__ex2g4s_0.j()) {
    var item = _iterator__ex2g4s_0.k();
    var tmp$ret$3 = to(0.0, item);
    destination_0.g(tmp$ret$3);
  }
  return plus(tmp, destination_0);
}
function card$lambda($this_card, $card, $w, $h, $covered) {
  return function (px, py) {
    numberCard($this_card, $card, px, py, $w, $h, $covered);
    return Unit_instance;
  };
}
function numberCard$lambda($this_numberCard, $suit, $cx, $size, $cy, $ink) {
  return function () {
    $this_numberCard.bj(get_shape($suit), $cx - $size / 2, $cy - $size / 2, $size, $ink);
    return Unit_instance;
  };
}
function Screen(width, height, density, left, top, right, bottom) {
  left = left === VOID ? 0.0 : left;
  top = top === VOID ? 0.0 : top;
  right = right === VOID ? 0.0 : right;
  bottom = bottom === VOID ? 0.0 : bottom;
  this.gj_1 = width;
  this.hj_1 = height;
  this.ij_1 = density;
  this.jj_1 = left;
  this.kj_1 = top;
  this.lj_1 = right;
  this.mj_1 = bottom;
}
protoOf(Screen).toString = function () {
  return 'Screen(width=' + this.gj_1 + ', height=' + this.hj_1 + ', density=' + this.ij_1 + ', left=' + this.jj_1 + ', top=' + this.kj_1 + ', right=' + this.lj_1 + ', bottom=' + this.mj_1 + ')';
};
protoOf(Screen).hashCode = function () {
  var result = getNumberHashCode(this.gj_1);
  result = imul_0(result, 31) + getNumberHashCode(this.hj_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.ij_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.jj_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.kj_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.lj_1) | 0;
  result = imul_0(result, 31) + getNumberHashCode(this.mj_1) | 0;
  return result;
};
protoOf(Screen).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Screen))
    return false;
  if (!equals(this.gj_1, other.gj_1))
    return false;
  if (!equals(this.hj_1, other.hj_1))
    return false;
  if (!equals(this.ij_1, other.ij_1))
    return false;
  if (!equals(this.jj_1, other.jj_1))
    return false;
  if (!equals(this.kj_1, other.kj_1))
    return false;
  if (!equals(this.lj_1, other.lj_1))
    return false;
  if (!equals(this.mj_1, other.mj_1))
    return false;
  return true;
};
function Layout(screen) {
  this.nj_1 = screen;
  this.oj_1 = this.nj_1.ij_1;
  var margin = 6 * this.oj_1;
  var left = this.nj_1.jj_1 + margin;
  var right = this.nj_1.gj_1 - this.nj_1.lj_1 - margin;
  this.ak_1 = this.nj_1.kj_1 + margin;
  this.bk_1 = this.nj_1.hj_1 - this.nj_1.mj_1 - margin;
  var height = this.bk_1 - this.ak_1;
  var panelW = 96 * this.oj_1;
  var panelX = right - panelW;
  var space = panelX - 2 * margin - left;
  var gap = 3 * this.oj_1;
  var tmp = this;
  var tmp0 = (space - 9 * gap) / 10;
  // Inline function 'kotlin.comparisons.minOf' call
  var b = height * 0.19;
  tmp.pj_1 = Math.min(tmp0, b);
  this.qj_1 = this.pj_1 * 1.5;
  var tmp_0 = this;
  var tmp0_0 = (space - 10 * this.pj_1) / 9;
  // Inline function 'kotlin.comparisons.minOf' call
  var b_0 = this.pj_1 * 0.25;
  var tmp$ret$1 = Math.min(tmp0_0, b_0);
  tmp_0.dk_1 = this.pj_1 + tmp$ret$1;
  this.ck_1 = left + (space - (9 * this.dk_1 + this.pj_1)) / 2;
  var tmp0_1 = 48 * this.oj_1;
  // Inline function 'kotlin.comparisons.minOf' call
  var b_1 = height * 0.15;
  var buttonH = Math.min(tmp0_1, b_1);
  this.rj_1 = new Rect(panelX + (panelW - this.pj_1) / 2, this.ak_1, this.pj_1, this.qj_1);
  this.sj_1 = new Rect(panelX, this.rj_1.ik() + margin, panelW, 80 * this.oj_1);
  var tmp_1 = this;
  // Inline function 'kotlin.collections.List' call
  // Inline function 'kotlin.collections.MutableList' call
  var list = ArrayList_init_$Create$_0(3);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < 3)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp$ret$3 = new Rect(panelX, this.bk_1 - buttonH - (2 - index | 0) * (buttonH + margin), panelW, buttonH);
      list.g(tmp$ret$3);
    }
     while (inductionVariable < 3);
  tmp_1.tj_1 = list;
  var tmp0_2 = right - left;
  // Inline function 'kotlin.comparisons.minOf' call
  var b_2 = 600 * this.oj_1;
  var menuW = Math.min(tmp0_2, b_2);
  // Inline function 'kotlin.comparisons.minOf' call
  var b_3 = 350 * this.oj_1;
  var menuH = Math.min(height, b_3);
  this.uj_1 = new Rect((left + right - menuW) / 2, this.ak_1 + (height - menuH) / 2, menuW, menuH);
  var pad = 14 * this.oj_1;
  var rowH = 44 * this.oj_1;
  var tilesTop = this.uj_1.fk_1 + 85 * this.oj_1;
  var tileW = (menuW - 2 * pad - 3 * margin) / 4;
  var tileH = (this.uj_1.ik() - pad - rowH - 26 * this.oj_1 - tilesTop - 2 * margin) / 3;
  var tmp_2 = this;
  // Inline function 'kotlin.collections.List' call
  // Inline function 'kotlin.collections.MutableList' call
  var list_0 = ArrayList_init_$Create$_0(12);
  // Inline function 'kotlin.repeat' call
  var inductionVariable_0 = 0;
  if (inductionVariable_0 < 12)
    do {
      var index_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var tmp$ret$10 = new Rect(this.uj_1.ek_1 + pad + (index_0 % 4 | 0) * (tileW + margin), tilesTop + (index_0 / 4 | 0) * (tileH + margin), tileW, tileH);
      list_0.g(tmp$ret$10);
    }
     while (inductionVariable_0 < 12);
  tmp_2.vj_1 = list_0;
  var tmp_3 = this;
  // Inline function 'kotlin.collections.List' call
  // Inline function 'kotlin.collections.MutableList' call
  var list_1 = ArrayList_init_$Create$_0(4);
  // Inline function 'kotlin.repeat' call
  var inductionVariable_1 = 0;
  if (inductionVariable_1 < 4)
    do {
      var index_1 = inductionVariable_1;
      inductionVariable_1 = inductionVariable_1 + 1 | 0;
      var tmp$ret$15 = new Rect(this.uj_1.ek_1 + pad + index_1 * (tileW + margin), this.uj_1.ik() - pad - rowH, tileW, rowH);
      list_1.g(tmp$ret$15);
    }
     while (inductionVariable_1 < 4);
  tmp_3.wj_1 = list_1;
  this.zj_1 = new Rect(this.vj_1.q(3).ek_1, this.uj_1.fk_1 + 7 * this.oj_1, tileW, 33 * this.oj_1);
  var tmp_4 = this;
  // Inline function 'kotlin.collections.List' call
  // Inline function 'kotlin.collections.MutableList' call
  var list_2 = ArrayList_init_$Create$_0(4);
  // Inline function 'kotlin.repeat' call
  var inductionVariable_2 = 0;
  if (inductionVariable_2 < 4)
    do {
      var index_2 = inductionVariable_2;
      inductionVariable_2 = inductionVariable_2 + 1 | 0;
      var tmp$ret$20 = new Rect(this.vj_1.q(index_2).ek_1, this.zj_1.ik() + margin, tileW, this.zj_1.hk_1);
      list_2.g(tmp$ret$20);
    }
     while (inductionVariable_2 < 4);
  tmp_4.xj_1 = list_2;
  var overW = 140 * this.oj_1;
  var tmp_5 = this;
  // Inline function 'kotlin.collections.List' call
  // Inline function 'kotlin.collections.MutableList' call
  var list_3 = ArrayList_init_$Create$_0(3);
  // Inline function 'kotlin.repeat' call
  var inductionVariable_3 = 0;
  if (inductionVariable_3 < 3)
    do {
      var index_3 = inductionVariable_3;
      inductionVariable_3 = inductionVariable_3 + 1 | 0;
      var tmp$ret$25 = new Rect(this.jk() + (index_3 - 1 | 0) * (overW + 2 * margin) - overW / 2, this.ak_1 + height * 0.74, overW, 48 * this.oj_1);
      list_3.g(tmp$ret$25);
    }
     while (inductionVariable_3 < 3);
  tmp_5.yj_1 = list_3;
}
protoOf(Layout).jk = function () {
  return (this.nj_1.jj_1 + this.nj_1.gj_1 - this.nj_1.lj_1) / 2;
};
protoOf(Layout).kk = function () {
  return (this.lk(0) + this.lk(9) + this.pj_1) / 2;
};
protoOf(Layout).lk = function (i) {
  return this.ck_1 + i * this.dk_1;
};
protoOf(Layout).mk = function (x, y) {
  if (y < this.ak_1 || y >= this.bk_1)
    return null;
  // Inline function 'kotlin.math.floor' call
  var x_0 = (x - this.ck_1 + (this.dk_1 - this.pj_1) / 2) / this.dk_1;
  var tmp$ret$0 = Math.floor(x_0);
  var i = numberToInt(tmp$ret$0);
  // Inline function 'kotlin.takeIf' call
  var tmp;
  if (0 <= i ? i < 10 : false) {
    tmp = i;
  } else {
    tmp = null;
  }
  return tmp;
};
protoOf(Layout).nk = function (count) {
  var tmp;
  if (count < 2) {
    tmp = 0.0;
  } else {
    var tmp0 = this.qj_1 * 0.48;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = (this.bk_1 - this.ak_1 - this.qj_1) / (count - 1 | 0);
    tmp = Math.min(tmp0, b);
  }
  return tmp;
};
function Rect(x, y, w, h) {
  this.ek_1 = x;
  this.fk_1 = y;
  this.gk_1 = w;
  this.hk_1 = h;
}
protoOf(Rect).ok = function () {
  return this.ek_1 + this.gk_1;
};
protoOf(Rect).ik = function () {
  return this.fk_1 + this.hk_1;
};
protoOf(Rect).pk = function (px, py) {
  return px >= this.ek_1 && px < this.ok() && py >= this.fk_1 && py < this.ik();
};
function Colors() {
  this.ji_1 = -16055264;
  this.ki_1 = -11922855;
  this.li_1 = -15071181;
  this.mi_1 = -7722338;
  this.ni_1 = -14003;
  this.oi_1 = -1035892;
  this.pi_1 = -15267277;
  this.qi_1 = -16317926;
  this.ri_1 = -9814112;
  this.si_1 = -5665834;
  this.ti_1 = -792065;
  this.ui_1 = -12717313;
  this.vi_1 = -41816;
  this.wi_1 = -393365;
  this.xi_1 = -14872256;
  this.yi_1 = -15594965;
}
protoOf(Colors).zi = function (suit) {
  var tmp;
  switch (suit.i1_1) {
    case 0:
      tmp = to(-10700545, -10789906);
      break;
    case 1:
      tmp = to(-34120, -2083457);
      break;
    case 2:
      tmp = to(-9568316, -15288934);
      break;
    case 3:
      tmp = to(-10660, -31688);
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  return tmp;
};
var Colors_instance;
function Colors_getInstance() {
  return Colors_instance;
}
function glass(_this__u8e3s4, w, h, dp) {
  var y = 0.0;
  while (y < h) {
    _this__u8e3s4.aj(0.0, y, w, dp, 0.0, 805306368);
    y = y + 3 * dp;
  }
  var edge = h * 0.12;
  _this__u8e3s4.cj(0.0, 0.0, w, edge, 0.0, 536870912, 0);
  _this__u8e3s4.cj(0.0, h - edge, w, edge, 0.0, 0, 1610612736);
}
function neon(_this__u8e3s4, x, y, w, h, radius, thickness, color) {
  _this__u8e3s4.dj(x, y, w, h, radius, thickness * 4, alpha(color, 40));
  _this__u8e3s4.dj(x, y, w, h, radius, thickness * 2.2, alpha(color, 80));
  _this__u8e3s4.dj(x, y, w, h, radius, thickness, color);
}
function alpha(_this__u8e3s4, alpha) {
  return _this__u8e3s4 & 16777215 | alpha << 24;
}
function crtText(_this__u8e3s4, text, x, y, size, color, align) {
  align = align === VOID ? Align_LEFT_getInstance() : align;
  var drift = size * 0.05;
  _this__u8e3s4.qk(text, x - drift, y, size, alpha(-41816, 144), align);
  _this__u8e3s4.qk(text, x + drift, y, size, alpha(-12717313, 144), align);
  _this__u8e3s4.qk(text, x, y, size, color, align);
}
function mix_0(a, b, t) {
  return mix$channel(a, b, t, 24) | mix$channel(a, b, t, 16) | mix$channel(a, b, t, 8) | mix$channel(a, b, t, 0);
}
function mix$channel($a, $b, $t, shift) {
  var from = ($a >>> shift | 0) & 255;
  return numberToInt(from + ((($b >>> shift | 0) & 255) - from | 0) * $t) << shift;
}
function Painter() {
}
var Align_LEFT_instance;
var Align_CENTER_instance;
var Align_RIGHT_instance;
var Align_entriesInitialized;
function Align_initEntries() {
  if (Align_entriesInitialized)
    return Unit_instance;
  Align_entriesInitialized = true;
  Align_LEFT_instance = new Align('LEFT', 0);
  Align_CENTER_instance = new Align('CENTER', 1);
  Align_RIGHT_instance = new Align('RIGHT', 2);
}
function Align(name, ordinal) {
  Enum.call(this, name, ordinal);
}
function Piece(outline, x, y, dx, dy, degrees, squeeze, scale, shade, edge) {
  dx = dx === VOID ? 0.0 : dx;
  dy = dy === VOID ? 0.0 : dy;
  degrees = degrees === VOID ? 0.0 : degrees;
  squeeze = squeeze === VOID ? 1.0 : squeeze;
  scale = scale === VOID ? 1.0 : scale;
  shade = shade === VOID ? 0 : shade;
  edge = edge === VOID ? 0 : edge;
  this.sk_1 = outline;
  this.tk_1 = x;
  this.uk_1 = y;
  this.vk_1 = dx;
  this.wk_1 = dy;
  this.xk_1 = degrees;
  this.yk_1 = squeeze;
  this.zk_1 = scale;
  this.al_1 = shade;
  this.bl_1 = edge;
}
function Align_LEFT_getInstance() {
  Align_initEntries();
  return Align_LEFT_instance;
}
function Align_CENTER_getInstance() {
  Align_initEntries();
  return Align_CENTER_instance;
}
function Align_RIGHT_getInstance() {
  Align_initEntries();
  return Align_RIGHT_instance;
}
function portraitCard(_this__u8e3s4, card, x, y, w, h, time, visible) {
  visible = visible === VOID ? h : visible;
  var _destruct__k2r9zo = Colors_instance.zi(_Card___get_suit__impl__austad(card));
  var top = _destruct__k2r9zo.z6();
  var bottom = _destruct__k2r9zo.a7();
  var r = w * 0.08;
  var b = w * 0.025;
  _this__u8e3s4.aj(x, y, w, h, r, -16317926);
  _this__u8e3s4.cj(x + b, y + b, w - 2 * b, h - 2 * b, r, top, bottom);
  var inset = w * 0.055;
  var art = new Art(_this__u8e3s4, x + inset, y + inset, (w - 2 * inset) / 100, new Tones(_Card___get_suit__impl__austad(card)), time % 4.0, visible);
  var tmp;
  var containsArg = art.hl_1;
  if (1.3 <= containsArg ? containsArg <= 1.38 : false) {
    tmp = 2.2;
  } else {
    var containsArg_0 = art.hl_1;
    if (3.52 <= containsArg_0 ? containsArg_0 <= 3.58 : false) {
      tmp = -1.6;
    } else {
      tmp = 0.0;
    }
  }
  var slip = tmp;
  wall(art, card);
  if (!(slip === 0.0)) {
    var tmp_0 = -slip * 1.5;
    var tmp_1 = alpha(-41816, 96);
    art.ol(tmp_0, tmp_1, portraitCard$lambda(card));
    var tmp_2 = slip * 1.5;
    var tmp_3 = alpha(-12717313, 96);
    art.ol(tmp_2, tmp_3, portraitCard$lambda_0(card));
  }
  art.ol(slip, null, portraitCard$lambda_1(card));
  art.pl();
  _this__u8e3s4.aj(x + b, y + b, w * 0.29, w * 0.385, r, top);
  _this__u8e3s4.ej(_Card___get_label__impl__c21b8e(card), x + w * 0.085, y + w * 0.325, w * 0.5, alpha(-16317926, 112));
  _this__u8e3s4.ej(_Card___get_label__impl__c21b8e(card), x + w * 0.068, y + w * 0.325, w * 0.5, -16317926);
  _this__u8e3s4.aj(x + w - b - w * 0.25, y + b, w * 0.25, w * 0.25, r, top);
  _this__u8e3s4.bj(get_shape(_Card___get_suit__impl__austad(card)), x + w - b - w * 0.21, y + b + w * 0.04, w * 0.17, -16317926);
}
function Art$Companion$FLOOR$lambda($this$Shape) {
  var inductionVariable = -5;
  if (inductionVariable <= 5)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var near = 0.5 + i * 0.16;
      var far = 0.5 + i * 0.075;
      if (0.0 <= near ? near <= 1.0 : false) {
        trace($this$Shape, listOf_0([to(far, 1.27), to(near + 0.006, 1.54), to(near - 0.006, 1.54)]));
      }
    }
     while (inductionVariable <= 5);
  return Unit_instance;
}
function Companion_19() {
  Companion_instance_19 = this;
  var tmp = this;
  tmp.ql_1 = new Shape(Art$Companion$FLOOR$lambda);
}
var Companion_instance_19;
function Companion_getInstance_19() {
  if (Companion_instance_19 == null)
    new Companion_19();
  return Companion_instance_19;
}
function Art(p, x, y, u, tones, time, visible) {
  Companion_getInstance_19();
  this.cl_1 = p;
  this.dl_1 = x;
  this.el_1 = y;
  this.fl_1 = u;
  this.gl_1 = tones;
  this.hl_1 = time;
  this.il_1 = visible / this.fl_1;
  this.jl_1 = 0.0;
  this.kl_1 = 0.0;
  this.ll_1 = null;
  this.ml_1 = false;
  this.nl_1 = mix_0(this.gl_1.vl_1, -1, 0.6);
}
protoOf(Art).wl = function () {
  return this.gl_1.vl_1;
};
protoOf(Art).q = function (shade) {
  return this.gl_1.ul_1.q(shade);
};
protoOf(Art).ol = function (by, tint, draw) {
  this.jl_1 = by;
  this.ll_1 = tint;
  draw(this);
  this.jl_1 = 0.0;
  this.ll_1 = null;
};
protoOf(Art).xl = function (by, draw) {
  this.kl_1 = this.kl_1 + by;
  draw();
  this.kl_1 = this.kl_1 - by;
};
protoOf(Art).yl = function (draw) {
  this.ml_1 = true;
  draw();
  this.ml_1 = false;
};
protoOf(Art).zl = function (times, phase) {
  // Inline function 'kotlin.math.sin' call
  var x = 2 * 3.141592653589793 * (this.hl_1 / 4.0 * times + phase);
  return (Math.sin(x) + 1) / 2;
};
protoOf(Art).am = function (times, phase, $super) {
  phase = phase === VOID ? 0.0 : phase;
  return $super === VOID ? this.zl(times, phase) : $super.zl.call(this, times, phase);
};
protoOf(Art).bm = function (times, phase) {
  return (this.hl_1 / 4.0 * times + phase) % 1;
};
protoOf(Art).cm = function (times, phase, $super) {
  phase = phase === VOID ? 0.0 : phase;
  return $super === VOID ? this.bm(times, phase) : $super.bm.call(this, times, phase);
};
protoOf(Art).dm = function (seed) {
  var step = imul_0(numberToInt(this.hl_1 * 15), 31) + imul_0(seed, 17) | 0;
  // Inline function 'kotlin.Long.plus' call
  var this_0 = multiply(numberToLong(step), new Long(7919, 0));
  var tmp0 = add(this_0, fromInt(104729));
  // Inline function 'kotlin.Long.times' call
  var other = step + 13 | 0;
  // Inline function 'kotlin.Long.rem' call
  var this_1 = multiply(tmp0, fromInt(other));
  var tmp$ret$2 = modulo(this_1, fromInt(1000));
  return toNumber(tmp$ret$2) / 1000;
};
protoOf(Art).em = function (shape, color, right, down, scale) {
  if (this.kl_1 + down + shape.hm() * 100 * scale < this.il_1) {
    var tmp = this.dl_1 + (this.jl_1 + right) * this.fl_1;
    var tmp_0 = this.el_1 + (this.kl_1 + down) * this.fl_1;
    var tmp_1 = 100 * this.fl_1 * scale;
    var tmp0_elvis_lhs = this.ll_1;
    this.cl_1.bj(shape, tmp, tmp_0, tmp_1, tmp0_elvis_lhs == null ? color : tmp0_elvis_lhs);
  }
};
protoOf(Art).im = function (shape, color, right, down, scale, $super) {
  right = right === VOID ? 0.0 : right;
  down = down === VOID ? 0.0 : down;
  scale = scale === VOID ? 1.0 : scale;
  var tmp;
  if ($super === VOID) {
    this.em(shape, color, right, down, scale);
    tmp = Unit_instance;
  } else {
    tmp = $super.em.call(this, shape, color, right, down, scale);
  }
  return tmp;
};
protoOf(Art).jm = function (left, top, w, h, color, radius) {
  if (top + this.kl_1 < this.il_1) {
    var tmp = this.dl_1 + ((this.ml_1 ? 100 - left - w : left) + this.jl_1) * this.fl_1;
    var tmp_0 = this.el_1 + (top + this.kl_1) * this.fl_1;
    var tmp_1 = w * this.fl_1;
    var tmp_2 = h * this.fl_1;
    var tmp_3 = radius * this.fl_1;
    var tmp0_elvis_lhs = this.ll_1;
    this.cl_1.aj(tmp, tmp_0, tmp_1, tmp_2, tmp_3, tmp0_elvis_lhs == null ? color : tmp0_elvis_lhs);
  }
};
protoOf(Art).km = function (left, top, w, h, color, radius, $super) {
  radius = radius === VOID ? 0.0 : radius;
  var tmp;
  if ($super === VOID) {
    this.jm(left, top, w, h, color, radius);
    tmp = Unit_instance;
  } else {
    tmp = $super.jm.call(this, left, top, w, h, color, radius);
  }
  return tmp;
};
protoOf(Art).lm = function (cx, cy, r, thickness, color) {
  var tmp = this.dl_1 + ((this.ml_1 ? 100 - cx : cx) - r + this.jl_1) * this.fl_1;
  var tmp_0 = this.el_1 + (cy - r + this.kl_1) * this.fl_1;
  var tmp_1 = 2 * r * this.fl_1;
  var tmp_2 = 2 * r * this.fl_1;
  var tmp_3 = r * this.fl_1;
  var tmp_4 = thickness * this.fl_1;
  var tmp0_elvis_lhs = this.ll_1;
  return this.cl_1.dj(tmp, tmp_0, tmp_1, tmp_2, tmp_3, tmp_4, tmp0_elvis_lhs == null ? color : tmp0_elvis_lhs);
};
protoOf(Art).mm = function (cx, cy, r, color) {
  return this.jm(cx - r, cy - r, 2 * r, 2 * r, color, r);
};
protoOf(Art).nm = function (cx, cy, r, color) {
  if (this.ll_1 == null) {
    this.mm(cx, cy, r * 2.6, alpha(color, 36));
    this.mm(cx, cy, r * 1.7, alpha(color, 72));
  }
  this.mm(cx, cy, r, color);
};
protoOf(Art).om = function (cx, cy, degrees, draw) {
  return this.cl_1.fj(this.dl_1 + ((this.ml_1 ? 100 - cx : cx) + this.jl_1) * this.fl_1, this.el_1 + (cy + this.kl_1) * this.fl_1, this.ml_1 ? -degrees : degrees, 1.0, draw);
};
protoOf(Art).pl = function () {
  var line = this.cm(1) * (155.0 - 6) + 1;
  this.km(1.0, line, 98.0, 3.0, 419430399);
  this.cl_1.dj(this.dl_1, this.el_1, 100 * this.fl_1, 155.0 * this.fl_1, 5 * this.fl_1, 2.2 * this.fl_1, this.q(0));
};
protoOf(Art).pm = function (top, bottom) {
  this.cl_1.cj(this.dl_1, this.el_1, 100 * this.fl_1, 155.0 * this.fl_1, 5 * this.fl_1, top, bottom);
  this.cl_1.cj(this.dl_1, this.el_1 + 127 * this.fl_1, 100 * this.fl_1, 28 * this.fl_1, 5 * this.fl_1, this.q(2), this.q(1));
  this.im(Companion_getInstance_19().ql_1, this.q(3));
  var _iterator__ex2g4s = listOf_0([127.0, 130.0, 135.0, 143.0]).i();
  while (_iterator__ex2g4s.j()) {
    var line = _iterator__ex2g4s.k();
    this.km(1.0, line, 98.0, 0.8, this.q(3));
  }
  this.jm(24.0, 140.0, 52.0, 7.0, alpha(this.q(0), 144), 3.5);
};
function Tones(suit) {
  this.rl_1 = Colors_instance.zi(suit).x6_1;
  this.sl_1 = Colors_instance.zi(suit).y6_1;
  this.tl_1 = -16121064;
  this.ul_1 = listOf_0([this.tl_1, mix_0(this.tl_1, this.sl_1, 0.25), mix_0(this.tl_1, this.sl_1, 0.48), mix_0(this.tl_1, this.sl_1, 0.78), mix_0(this.sl_1, this.rl_1, 0.45), this.rl_1, mix_0(this.rl_1, -1, 0.6)]);
  var tmp = this;
  var tmp_0;
  switch (suit.i1_1) {
    case 0:
      tmp_0 = -45149;
      break;
    case 1:
      tmp_0 = -12717313;
      break;
    case 2:
      tmp_0 = -41744;
      break;
    case 3:
      tmp_0 = -13047553;
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  tmp.vl_1 = tmp_0;
}
function wall(_this__u8e3s4, card) {
  var tmp;
  switch (_Card___get_label__impl__c21b8e(card)) {
    case 'J':
      street(_this__u8e3s4);
      tmp = Unit_instance;
      break;
    case 'Q':
      cyberspace(_this__u8e3s4);
      tmp = Unit_instance;
      break;
    case 'K':
      penthouse(_this__u8e3s4);
      tmp = Unit_instance;
      break;
    default:
      downtown(_this__u8e3s4);
      tmp = Unit_instance;
      break;
  }
  return tmp;
}
function figure(_this__u8e3s4, card) {
  var tmp;
  switch (_Card___get_label__impl__c21b8e(card)) {
    case 'J':
      jack(_this__u8e3s4);
      tmp = Unit_instance;
      break;
    case 'Q':
      queen(_this__u8e3s4);
      tmp = Unit_instance;
      break;
    case 'K':
      king(_this__u8e3s4);
      tmp = Unit_instance;
      break;
    default:
      tower(_this__u8e3s4, _Card___get_suit__impl__austad(card));
      tmp = Unit_instance;
      break;
  }
  return tmp;
}
function street(_this__u8e3s4) {
  _this__u8e3s4.pm(_this__u8e3s4.q(1), _this__u8e3s4.q(2));
  _this__u8e3s4.im(City_getInstance().qm_1, mix_0(_this__u8e3s4.q(1), _this__u8e3s4.q(2), 0.6));
  _this__u8e3s4.im(City_getInstance().rm_1, _this__u8e3s4.q(1));
  var inductionVariable = 0;
  if (inductionVariable <= 13)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var lit = _this__u8e3s4.dm(i / 3 | 0) > 0.08 ? alpha(_this__u8e3s4.q(4), 144) : _this__u8e3s4.q(2);
      _this__u8e3s4.km(4.0 + (imul_0(i, 37) % 92 | 0), 76.0 + (imul_0(i, 23) % 46 | 0), 2.0, 2.6, lit);
    }
     while (inductionVariable <= 13);
  var passing = _this__u8e3s4.cm(1) * 130 - 15;
  if (2.0 <= passing ? passing <= 92.0 : false) {
    _this__u8e3s4.jm(passing, 36.0, 6.0, 1.2, alpha(_this__u8e3s4.wl(), 176), 0.6);
  }
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index = 0;
  var _iterator__ex2g4s = City_getInstance().tm_1.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var on = !(checkIndexOverflow(_unary__edvuaz) === 3) || _this__u8e3s4.dm(40) > 0.35;
    _this__u8e3s4.im(item, on ? _this__u8e3s4.wl() : alpha(_this__u8e3s4.wl(), 48));
  }
}
function cyberspace(_this__u8e3s4) {
  _this__u8e3s4.pm(_this__u8e3s4.q(0), _this__u8e3s4.q(2));
  var inductionVariable = 0;
  if (inductionVariable <= 12)
    do {
      var column = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var head = _this__u8e3s4.bm(1 + (imul_0(column, 5) % 3 | 0) | 0, column * 0.37 % 1) * 170 - 20;
      var inductionVariable_0 = 0;
      if (inductionVariable_0 <= 8)
        do {
          var i = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var top = head - imul_0(i, 6);
          if (top > 2 && top < 122) {
            _this__u8e3s4.km(3.5 + column * 7.4, top, 2.8, 4.0, alpha(_this__u8e3s4.q(4), 144 - imul_0(i, 16) | 0));
          }
        }
         while (inductionVariable_0 <= 8);
    }
     while (inductionVariable <= 12);
}
function penthouse(_this__u8e3s4) {
  _this__u8e3s4.pm(_this__u8e3s4.q(1), _this__u8e3s4.q(2));
  _this__u8e3s4.cl_1.cj(_this__u8e3s4.dl_1 + 12 * _this__u8e3s4.fl_1, _this__u8e3s4.el_1 + 14 * _this__u8e3s4.fl_1, 76 * _this__u8e3s4.fl_1, 76 * _this__u8e3s4.fl_1, 38 * _this__u8e3s4.fl_1, _this__u8e3s4.q(5), _this__u8e3s4.q(3));
  var inductionVariable = 0;
  if (inductionVariable <= 5)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      _this__u8e3s4.km(11.0, 48.0 + imul_0(i, 7), 78.0, 1.0 + i * 0.7, mix_0(_this__u8e3s4.q(1), _this__u8e3s4.q(2), 0.35 + i * 0.05));
    }
     while (inductionVariable <= 5);
  _this__u8e3s4.im(City_getInstance().qm_1, _this__u8e3s4.q(1), VOID, 26.0);
  var inductionVariable_0 = 0;
  if (inductionVariable_0 <= 11)
    do {
      var i_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var lit = _this__u8e3s4.dm(i_0) > 0.05 ? alpha(_this__u8e3s4.q(4), 128) : _this__u8e3s4.q(1);
      _this__u8e3s4.km(4.0 + (imul_0(i_0, 41) % 92 | 0), 100.0 + (imul_0(i_0, 19) % 25 | 0), 1.8, 2.4, lit);
    }
     while (inductionVariable_0 <= 11);
  var _iterator__ex2g4s = listOf_0([20.0, 79.0]).i();
  while (_iterator__ex2g4s.j()) {
    var post = _iterator__ex2g4s.k();
    _this__u8e3s4.km(post, 1.0, 1.4, 126.0, _this__u8e3s4.q(0));
  }
  _this__u8e3s4.cl_1.cj(_this__u8e3s4.dl_1, _this__u8e3s4.el_1 + 127 * _this__u8e3s4.fl_1, 100 * _this__u8e3s4.fl_1, 28 * _this__u8e3s4.fl_1, 5 * _this__u8e3s4.fl_1, _this__u8e3s4.q(2), _this__u8e3s4.q(1));
  var _iterator__ex2g4s_0 = listOf_0([127.0, 130.0, 135.0, 143.0]).i();
  while (_iterator__ex2g4s_0.j()) {
    var line = _iterator__ex2g4s_0.k();
    _this__u8e3s4.km(1.0, line, 98.0, 0.8, _this__u8e3s4.q(3));
  }
  _this__u8e3s4.jm(24.0, 140.0, 56.0, 7.0, alpha(_this__u8e3s4.q(0), 144), 3.5);
}
function downtown(_this__u8e3s4) {
  _this__u8e3s4.pm(_this__u8e3s4.q(0), _this__u8e3s4.q(2));
  var inductionVariable = 0;
  if (inductionVariable <= 15)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      _this__u8e3s4.mm(4.0 + (imul_0(i, 29) % 93 | 0), 4.0 + (imul_0(i, 17) % 50 | 0), 0.5, alpha(_this__u8e3s4.q(6), 80 + numberToInt(96 * _this__u8e3s4.zl(1, i * 0.3)) | 0));
    }
     while (inductionVariable <= 15);
  var _iterator__ex2g4s = listOf_0([to(14.0, 1), to(86.0, -1)]).i();
  while (_iterator__ex2g4s.j()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.k();
    var base = _destruct__k2r9zo.z6();
    var side = _destruct__k2r9zo.a7();
    var tmp = side * (4 + 13 * _this__u8e3s4.zl(1, base / 100));
    _this__u8e3s4.om(base, 127.0, tmp, downtown$lambda(_this__u8e3s4, base));
  }
  _this__u8e3s4.im(City_getInstance().qm_1, mix_0(_this__u8e3s4.q(1), _this__u8e3s4.q(2), 0.6));
  car(_this__u8e3s4, 60.0, _this__u8e3s4.bm(1, 0.3), 0.7, _this__u8e3s4.q(5));
  _this__u8e3s4.im(City_getInstance().rm_1, _this__u8e3s4.q(1));
  var inductionVariable_0 = 0;
  if (inductionVariable_0 <= 13)
    do {
      var i_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      _this__u8e3s4.km(4.0 + (imul_0(i_0, 37) % 92 | 0), 84.0 + (imul_0(i_0, 23) % 40 | 0), 2.0, 2.6, _this__u8e3s4.dm(i_0 / 3 | 0) > 0.06 ? alpha(_this__u8e3s4.q(4), 144) : _this__u8e3s4.q(2));
    }
     while (inductionVariable_0 <= 13);
}
function jack(_this__u8e3s4) {
  return _this__u8e3s4.yl(jack$lambda(_this__u8e3s4));
}
function queen(_this__u8e3s4) {
  var breath = _this__u8e3s4.am(2) * 0.8;
  var wire = Queen_getInstance().zn_1.q(numberToInt(_this__u8e3s4.cm(4) * 20) % 20 | 0);
  var live = _this__u8e3s4.dm(3) > 0.2 ? 88 : 144;
  var _iterator__ex2g4s = wire.do_1.i();
  while (_iterator__ex2g4s.j()) {
    var part = _iterator__ex2g4s.k();
    _this__u8e3s4.im(part, alpha(_this__u8e3s4.wl(), live / 2 | 0));
  }
  var _iterator__ex2g4s_0 = wire.bo_1.i();
  while (_iterator__ex2g4s_0.j()) {
    var part_0 = _iterator__ex2g4s_0.k();
    _this__u8e3s4.im(part_0, mix_0(_this__u8e3s4.wl(), _this__u8e3s4.q(1), 0.35));
  }
  var sway = (_this__u8e3s4.zl(2, 0.1) - 0.5) * 9;
  _this__u8e3s4.xl(breath, queen$lambda(_this__u8e3s4, sway));
  _this__u8e3s4.im(Queen_getInstance().nn_1, _this__u8e3s4.q(2));
  _this__u8e3s4.im(Queen_getInstance().mn_1, _this__u8e3s4.q(3));
  _this__u8e3s4.im(Queen_getInstance().qn_1, _this__u8e3s4.q(4));
  _this__u8e3s4.im(Queen_getInstance().on_1, _this__u8e3s4.q(6));
  _this__u8e3s4.im(Queen_getInstance().pn_1, _this__u8e3s4.q(5));
  _this__u8e3s4.km(38.8, 107.4, 10.6, 1.6, _this__u8e3s4.wl());
  _this__u8e3s4.km(52.6, 107.4, 10.8, 1.6, _this__u8e3s4.wl());
  _this__u8e3s4.km(33.5, 142.6, 14.5, 1.4, _this__u8e3s4.wl());
  _this__u8e3s4.km(57.0, 142.6, 14.5, 1.4, _this__u8e3s4.wl());
  _this__u8e3s4.xl(breath, queen$lambda_0(_this__u8e3s4));
  var _iterator__ex2g4s_1 = wire.eo_1.i();
  while (_iterator__ex2g4s_1.j()) {
    var part_1 = _iterator__ex2g4s_1.k();
    _this__u8e3s4.im(part_1, alpha(_this__u8e3s4.wl(), live));
  }
  var _iterator__ex2g4s_2 = wire.co_1.i();
  while (_iterator__ex2g4s_2.j()) {
    var part_2 = _iterator__ex2g4s_2.k();
    _this__u8e3s4.im(part_2, _this__u8e3s4.nl_1);
  }
  _this__u8e3s4.nm(86.0, 58.0 + breath, 1.8, _this__u8e3s4.nl_1);
  var _destruct__k2r9zo = wire.fo_1;
  var tipX = _destruct__k2r9zo.z6();
  var tipY = _destruct__k2r9zo.a7();
  _this__u8e3s4.nm(tipX, tipY, 1.8, _this__u8e3s4.nl_1);
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index = 0;
  var _iterator__ex2g4s_3 = Queen_getInstance().xn_1.i();
  while (_iterator__ex2g4s_3.j()) {
    var item = _iterator__ex2g4s_3.k();
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var i = checkIndexOverflow(_unary__edvuaz);
    if (_this__u8e3s4.dm(20 + i | 0) > 0.4) {
      _this__u8e3s4.im(item, _this__u8e3s4.nl_1, tipX, tipY);
    }
  }
}
function king(_this__u8e3s4) {
  var breath = _this__u8e3s4.am(2) * 0.8;
  var containsArg = _this__u8e3s4.hl_1;
  var revving = 1.6 <= containsArg ? containsArg <= 2.7 : false;
  _this__u8e3s4.im(King_getInstance().yo_1, _this__u8e3s4.q(1));
  _this__u8e3s4.im(King_getInstance().xo_1, _this__u8e3s4.q(2));
  _this__u8e3s4.im(King_getInstance().ap_1, _this__u8e3s4.q(3));
  _this__u8e3s4.im(King_getInstance().zo_1, _this__u8e3s4.q(5));
  _this__u8e3s4.xl(breath, king$lambda(_this__u8e3s4, revving));
}
function tower(_this__u8e3s4, suit) {
  var tower = Companion_getInstance_20().rp(suit);
  var iterator = tower.vp_1.i();
  var index = 0;
  while (iterator.j()) {
    var i = index;
    index = index + 1 | 0;
    var mast = iterator.k();
    var cx = mast.z6();
    var tip = mast.a7();
    var roof = mast.zd();
    _this__u8e3s4.km(cx - 0.7, tip, 1.4, roof - tip, _this__u8e3s4.q(5));
    _this__u8e3s4.nm(cx, tip, 1.5, mix_0(_this__u8e3s4.q(2), _this__u8e3s4.nl_1, _this__u8e3s4.zl(3, i * 0.5)));
  }
  var _iterator__ex2g4s = tower.sp_1.i();
  while (_iterator__ex2g4s.j()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.k();
    var shape = _destruct__k2r9zo.z6();
    var shade = _destruct__k2r9zo.a7();
    _this__u8e3s4.im(shape, _this__u8e3s4.q(shade));
  }
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index_0 = 0;
  var _iterator__ex2g4s_0 = tower.xp_1.i();
  while (_iterator__ex2g4s_0.j()) {
    var item = _iterator__ex2g4s_0.k();
    var _unary__edvuaz = index_0;
    index_0 = _unary__edvuaz + 1 | 0;
    var column = checkIndexOverflow(_unary__edvuaz);
    var inductionVariable = 0;
    var last = (124 - tower.yp_1 | 0) / 5 | 0;
    if (inductionVariable < last)
      do {
        var row = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var seed = (((imul_0(column, 37) + imul_0(row, 61) | 0) + imul_0(imul_0(column, row), 13) | 0) % 100 | 0) / 100.0;
        var lit = (seed + _this__u8e3s4.cm(1)) % 1 < 0.55;
        _this__u8e3s4.km(item, tower.yp_1 + row * 5.0, 3.0, 2.6, !lit ? alpha(_this__u8e3s4.q(0), 144) : seed * 100 % 7 < 1 ? _this__u8e3s4.wl() : _this__u8e3s4.q(6));
      }
       while (inductionVariable < last);
  }
  var _iterator__ex2g4s_1 = tower.wp_1.i();
  while (_iterator__ex2g4s_1.j()) {
    var _destruct__k2r9zo_0 = _iterator__ex2g4s_1.k();
    var height = _destruct__k2r9zo_0.z6();
    var half = _destruct__k2r9zo_0.a7();
    _this__u8e3s4.km(50 - half, height, 2 * half, 1.5, mix_0(_this__u8e3s4.q(1), _this__u8e3s4.wl(), 0.55));
    var out = _this__u8e3s4.cm(3) * (half - 3);
    _this__u8e3s4.km(50 - out - 3, height, 3.0, 1.5, _this__u8e3s4.nl_1);
    _this__u8e3s4.km(50 + out, height, 3.0, 1.5, _this__u8e3s4.nl_1);
  }
  _this__u8e3s4.km(49.0, tower.yp_1 - 1.0, 2.0, 125.0 - tower.yp_1, _this__u8e3s4.q(0));
  _this__u8e3s4.jm(48.6, tower.yp_1 + (118 - tower.yp_1 | 0) * _this__u8e3s4.am(1), 2.8, 5.0, _this__u8e3s4.wl(), 0.8);
  _this__u8e3s4.km(41.0, 131.0, 18.0, 10.0, _this__u8e3s4.q(0));
  var inductionVariable_0 = 0;
  if (inductionVariable_0 <= 2)
    do {
      var i_0 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      _this__u8e3s4.km(42.6 + i_0 * 5.2, 132.4, 4.4, 8.6, mix_0(_this__u8e3s4.q(4), _this__u8e3s4.nl_1, 0.4 + 0.4 * _this__u8e3s4.zl(2, i_0 * 0.15)));
    }
     while (inductionVariable_0 <= 2);
  _this__u8e3s4.jm(36.0, 141.0, 28.0, 1.6, alpha(_this__u8e3s4.wl(), 160), 0.8);
  var tmp;
  var tmp_0;
  var containsArg = _this__u8e3s4.hl_1;
  if (2.6 <= containsArg ? containsArg <= 2.66 : false) {
    tmp_0 = true;
  } else {
    var containsArg_0 = _this__u8e3s4.hl_1;
    tmp_0 = 2.74 <= containsArg_0 ? containsArg_0 <= 2.86 : false;
  }
  if (tmp_0) {
    tmp = 0.25;
  } else {
    tmp = 0.85 + 0.15 * _this__u8e3s4.zl(2, 0.25);
  }
  var power = tmp;
  var color = mix_0(_this__u8e3s4.q(1), _this__u8e3s4.wl(), power);
  var r = tower.up_1 * 0.68;
  _this__u8e3s4.mm(50.0, tower.tp_1, r, _this__u8e3s4.q(0));
  if (power > 0.5) {
    _this__u8e3s4.lm(50.0, tower.tp_1, r, 3.6, alpha(_this__u8e3s4.wl(), 64));
  }
  _this__u8e3s4.lm(50.0, tower.tp_1, r, 1.3, color);
  if (power > 0.5) {
    tower$logo(_this__u8e3s4, suit, tower, tower.up_1 * 1.14, alpha(_this__u8e3s4.wl(), 72));
  }
  tower$logo(_this__u8e3s4, suit, tower, tower.up_1 * 0.94, color);
  tower$logo(_this__u8e3s4, suit, tower, tower.up_1 * 0.5, mix_0(color, -1, 0.5 * power));
  car(_this__u8e3s4, 95.0, _this__u8e3s4.cm(1), -1.0, _this__u8e3s4.q(6));
  car(_this__u8e3s4, 74.0, _this__u8e3s4.bm(1, 0.55), 0.85, _this__u8e3s4.q(5));
  var inductionVariable_1 = 0;
  if (inductionVariable_1 <= 2)
    do {
      var i_1 = inductionVariable_1;
      inductionVariable_1 = inductionVariable_1 + 1 | 0;
      var at = _this__u8e3s4.bm(2, i_1 * 0.33) * 110 - 6;
      if (2.0 <= at ? at <= 92.0 : false) {
        _this__u8e3s4.jm(at, 149.5, 6.0, 1.2, _this__u8e3s4.nl_1, 0.6);
      }
      var other = 100 - _this__u8e3s4.bm(2, i_1 * 0.33 + 0.15) * 110;
      if (2.0 <= other ? other <= 92.0 : false) {
        _this__u8e3s4.jm(other, 146.0, 5.0, 1.1, _this__u8e3s4.wl(), 0.5);
      }
    }
     while (inductionVariable_1 <= 2);
}
function City() {
  City_instance = this;
  this.qm_1 = poly('1,128 1,70 9,70 9,58 20,58 20,74 30,74 30,50 34,50 34,44 40,44 40,66 52,66 52,54 62,54 62,72 70,72 70,48 80,48 80,62 90,62 90,52 99,52 99,128');
  this.rm_1 = poly('1,128 1,92 12,92 12,82 24,82 24,100 36,100 36,88 46,88 46,104 58,104 58,90 72,90 72,80 84,80 84,96 99,96 99,128');
  this.sm_1 = poly('-1,0 1,0 6,-84 -6,-84');
  var tmp = this;
  // Inline function 'kotlin.collections.map' call
  var this_0 = listOf_0(['6,46 15,46 15,49 6,49', '6,52 9,52 9,60 6,60', '12,52 15,52 15,60 12,60', '6,63 15,63 15,66 12,66 12,72 9,72 9,66 6,66', '6,75 15,75 15,78 6,78']);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var tmp$ret$0 = poly(item);
    destination.g(tmp$ret$0);
  }
  tmp.tm_1 = destination;
}
var City_instance;
function City_getInstance() {
  if (City_instance == null)
    new City();
  return City_instance;
}
function car(_this__u8e3s4, height, way, size, color) {
  // Inline function 'kotlin.math.abs' call
  var s = Math.abs(size);
  var nose = size > 0 ? way * 130 - 15 : 115 - way * 130;
  var back = size > 0 ? nose - 9 * s : nose;
  if (back < 3 || back + 9 * s > 97)
    return Unit_instance;
  _this__u8e3s4.jm(back + 2 * s, height - 1.6 * s, 4.5 * s, 2.4 * s, _this__u8e3s4.q(0), 1.2 * s);
  _this__u8e3s4.jm(back, height, 9 * s, 2.4 * s, color, 1.2 * s);
  _this__u8e3s4.nm(size > 0 ? nose - s : nose + s, height + 1.2 * s, 0.9 * s, _this__u8e3s4.nl_1);
  _this__u8e3s4.mm(size > 0 ? back + s : back + 8 * s, height + 1.2 * s, 0.8 * s, _this__u8e3s4.wl());
}
function Jack() {
  Jack_instance = this;
  this.zp_1 = mirrored('41,27 40,19 35,16 41,14 40,8 46,11 51,5 54,10 62,7 60,14 65,17 60,20 59.5,27 57,21 52,19 47,22 44,20 43,27');
  this.aq_1 = mirrored('41,27 40,19 35,16 41,14 40,8 46,11 48,15 44,18 43,27');
  this.bq_1 = mirrored('43,18 57,18 58,27 55.5,33 50,36.5 44.5,33 42,27');
  this.cq_1 = mirrored('51,18 57,18 58,27 55.5,33 50,36.5 52,29');
  this.dq_1 = mirrored('41.6,24 58.6,24 58,28.6 52.6,29.2 50.4,27.2 48,29.2 42.4,28.6');
  this.eq_1 = mirrored('47.5,32.2 53.6,31 53,32.4 48.4,33.2');
  this.fq_1 = mirrored('46,32 54,32 56,42 44,42');
  this.gq_1 = mirrored('44,41 56,41 56,80 44,80');
  this.hq_1 = mirrored('33,44 44,39 48,52 46,74 34,77 34,60');
  this.iq_1 = mirrored('67,44 56,39 52,52 54,74 66,77 66,60');
  this.jq_1 = mirrored('44,33 40,40 36,46 46,56 48,50 45,42');
  this.kq_1 = mirrored('56,33 60,40 64,46 54,56 52,50 55,42');
  this.lq_1 = mirrored('36,76 64,76 65,82 35,82');
  this.mq_1 = mirrored('33,44 40,49 31,67 23,66 26,52');
  this.nq_1 = mirrored('23,67 30,66 25.5,52 18.5,53.5');
  this.oq_1 = mirrored('22,62 31,62 31,69 22,69');
  this.pq_1 = mirrored('17,54 25.5,52.6 25,47 20,45 16.6,48.5');
  this.qq_1 = mirrored('67,44 73,51 76,66 69,68 64,56');
  this.rq_1 = mirrored('69,66 76,65 70,82 62,81');
  this.sq_1 = mirrored('35,81 50.5,81 49,98 46.5,114 45.5,134 34.5,134 35.5,112 33.5,96');
  this.tq_1 = mirrored('49.5,81 65,81 67,96 67.5,112 70,134 59,134 54.5,114 51,98');
  this.uq_1 = mirrored('35,81 41,81 40,98 41,114 39,134 34.5,134 35.5,112 33.5,96');
  this.vq_1 = mirrored('35.5,107 47,107 46,117 41,120 36,117');
  this.wq_1 = mirrored('55,107 67,107 67.5,117 62,120 57,117');
  this.xq_1 = mirrored('33,129 47,129 47,144 29,144 29.5,139 33,136');
  this.yq_1 = mirrored('57.5,129 71.5,129 72,136 75.5,139 76,144 57.5,144');
  this.zq_1 = mirrored('63,88 69,87 70,102 64.5,103');
  this.ar_1 = mirrored('40,43 44,41 66,41 70,43.5 70,50 54,51.5 53,56 47.5,56 45,64.5 37,63.5 40.5,51');
  this.br_1 = mirrored('44,42.6 65,42.6 65,44.6 44,44.6');
  this.cr_1 = mirrored('55,46 69,46 69,48.6 55,48.6');
}
var Jack_instance;
function Jack_getInstance() {
  if (Jack_instance == null)
    new Jack();
  return Jack_instance;
}
function spin(_this__u8e3s4, at) {
  var t = (at + 4.0) % 4.0;
  return -65 + 1080 * spin$ease(t / 1.5) - 1080 * spin$ease((t - 2) / 1.5);
}
function Wire(behind, before, haloBehind, haloBefore, tip) {
  this.bo_1 = behind;
  this.co_1 = before;
  this.do_1 = haloBehind;
  this.eo_1 = haloBefore;
  this.fo_1 = tip;
}
function wires$_anonymous_$shapes_ej9py7(stretches, points, front, wide) {
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var _iterator__ex2g4s = stretches.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    if (points.q(first(element)).yd_1 === front) {
      destination.g(element);
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
  var _iterator__ex2g4s_0 = destination.i();
  while (_iterator__ex2g4s_0.j()) {
    var item = _iterator__ex2g4s_0.k();
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(item, 10));
    var _iterator__ex2g4s_1 = item.i();
    while (_iterator__ex2g4s_1.j()) {
      var item_0 = _iterator__ex2g4s_1.k();
      var tmp$ret$3 = to(points.q(item_0).wd_1, points.q(item_0).xd_1);
      destination_1.g(tmp$ret$3);
    }
    var tmp = destination_1;
    var tmp$ret$6 = ribbon(tmp, Queen$wires$_anonymous_$shapes$lambda_ngdqni(wide, item));
    destination_0.g(tmp$ret$6);
  }
  return destination_0;
}
function Queen$wires$_anonymous_$shapes$lambda_ngdqni($wide, $part) {
  return function (i) {
    return $wide * (1.15 - 0.75 * $part.q(i) / 90);
  };
}
function Queen() {
  Queen_instance = this;
  this.um_1 = poly('41,17 45,10 55,10 59,17 61.5,31 57,37 43,37 38.5,31');
  this.vm_1 = poly('36,12 42,14 37,28 34,42 27,52 25,49 29,38 31,24');
  this.wm_1 = poly('64,12 58,14 63,28 66,42 73,52 75,49 71,38 69,24');
  this.xm_1 = poly('43,17 57,17 58,26 55,32 50,35.5 45,32 42,26');
  this.ym_1 = poly('51,17 57,17 58,26 55,32 50,35.5 52,28');
  this.zm_1 = poly('41.4,26 41,16 46,11 54,11 59,16 58.6,26 56.4,21 51,22.4 48,20.6 43.4,22');
  this.an_1 = poly('52,11 54,11 59,16 58.6,26 56.4,21 53.6,21.6');
  this.bn_1 = poly('40.6,14.6 50,12 59.4,14.6 59,18 50,15.6 41,18');
  this.cn_1 = poly('43.6,25.2 46,24 48.6,25.8 46,26.8');
  this.dn_1 = poly('56.4,25.2 54,24 51.4,25.8 54,26.8');
  this.en_1 = poly('47.4,30.6 50,29.8 52.6,30.6 50,32.4');
  this.fn_1 = poly('47,33 53,33 54,42 46,42');
  this.gn_1 = poly('42,42 58,42 58.5,56 55.5,67 59,82 62,92 50,97 38,92 41,82 44.5,67 41.5,56');
  this.hn_1 = poly('50,42 58,42 58.5,56 55.5,67 59,82 62,92 50,97');
  this.in_1 = poly('35,45 45,39 48,46 45,60 36,61');
  this.jn_1 = poly('65,45 55,39 52,46 55,60 64,61');
  this.kn_1 = poly('41,42 45,35 50,43 55,35 59,42 53,49 50,46 47,49');
  this.ln_1 = poly('41.4,79 58.6,79 60,84 40,84');
  this.mn_1 = poly('38,90 50.4,95 49,112 47,134 39.5,134 39.5,112');
  this.nn_1 = poly('49.6,95 62,90 63.5,112 65.5,134 58,134 53,112');
  this.on_1 = poly('38.6,106 49.6,106 48,126 48,144 33.5,144 34,140 38.6,136 39.4,122');
  this.pn_1 = poly('45,106 49.6,106 48,126 48,144 43,144 44,126');
  this.qn_1 = poly('52.4,106 63.4,106 64.6,122 66.4,136 71,140 71.5,144 57,144 57,126');
  this.rn_1 = poly('35,45 42,49 30,63 23.5,59');
  this.sn_1 = poly('23.4,59 30,62.6 24.6,47 18.6,48.4');
  this.tn_1 = poly('18,48.6 25,47 24.6,42.6 20.6,40.6 17.4,43.6');
  this.un_1 = poly('65,45 58,49 70,62 76,57.6');
  this.vn_1 = poly('70,57 72.6,62.6 84,60.4 83,55.6');
  this.wn_1 = poly('82.6,55 88,55.4 89,59 84,61');
  var tmp = this;
  // Inline function 'kotlin.collections.map' call
  var this_0 = listOf_0(['0,0 5,3 3.6,4 8,8 2.4,5 3.8,4', '0,0 -4,4 -2.6,4.6 -7,9 -1,5.4 -2.2,4.8', '0,0 3,-5 4,-3.8 7,-9 5,-2.6 3.8,-3.6']);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var tmp$ret$0 = poly(item);
    destination.g(tmp$ret$0);
  }
  tmp.xn_1 = destination;
  this.yn_1 = 20;
  var tmp_0 = this;
  // Inline function 'kotlin.collections.List' call
  // Inline function 'kotlin.collections.MutableList' call
  var list = ArrayList_init_$Create$_0(20);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < 20)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var swing = 2 * 3.141592653589793 * index / 20;
      // Inline function 'kotlin.collections.map' call
      var this_1 = numberRangeToNumber(0, 90);
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
      var inductionVariable_0 = this_1.uc_1;
      var last_0 = this_1.vc_1;
      if (inductionVariable_0 <= last_0)
        do {
          var item_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var t = item_0 / 90;
          var tmp_1 = 2 * 3.141592653589793 * 1.72 * t;
          var tmp_2 = 0.55 * t;
          // Inline function 'kotlin.math.sin' call
          var x = swing - 3.5 * t;
          var angle = tmp_1 + tmp_2 * Math.sin(x);
          var tmp_3 = 34 + 5 * t;
          var tmp_4 = 2.5 * t;
          // Inline function 'kotlin.math.sin' call
          var x_0 = 2 * 3.141592653589793 * 5 * t - 2 * swing;
          var reach = tmp_3 + tmp_4 * Math.sin(x_0);
          // Inline function 'kotlin.math.cos' call
          var px = 50 + reach * Math.cos(angle);
          var tmp_5 = 58 + 66 * t;
          // Inline function 'kotlin.math.sin' call
          var tmp_6 = tmp_5 + 9 * Math.sin(angle);
          var tmp_7 = 4 * t;
          // Inline function 'kotlin.math.sin' call
          var x_1 = swing + 7 * t;
          var py = tmp_6 + tmp_7 * Math.sin(x_1);
          var tmp_8 = coerceIn_1(px, 4.0, 96.0);
          var tmp_9 = py;
          // Inline function 'kotlin.math.sin' call
          var tmp$ret$8 = Math.sin(angle);
          var tmp$ret$9 = new Triple(tmp_8, tmp_9, tmp$ret$8 >= 0);
          destination_0.g(tmp$ret$9);
        }
         while (!(item_0 === last_0));
      var points = destination_0;
      var stretches = mutableListOf([mutableListOf([0])]);
      var inductionVariable_1 = 1;
      if (inductionVariable_1 <= 90)
        do {
          var i = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          // Inline function 'kotlin.collections.plusAssign' call
          last(stretches).g(i);
          if (!(points.q(i).yd_1 === points.q(first(last(stretches))).yd_1) && i < 90) {
            // Inline function 'kotlin.collections.plusAssign' call
            var element = mutableListOf([i]);
            stretches.g(element);
          }
        }
         while (inductionVariable_1 <= 90);
      var tmp_10 = wires$_anonymous_$shapes_ej9py7(stretches, points, false, 1.5);
      var tmp_11 = wires$_anonymous_$shapes_ej9py7(stretches, points, true, 1.5);
      var tmp_12 = wires$_anonymous_$shapes_ej9py7(stretches, points, false, 5.0);
      var tmp_13 = wires$_anonymous_$shapes_ej9py7(stretches, points, true, 5.0);
      // Inline function 'kotlin.let' call
      var it = last(points);
      var tmp$ret$15 = to(it.wd_1, it.xd_1);
      var tmp$ret$16 = new Wire(tmp_10, tmp_11, tmp_12, tmp_13, tmp$ret$15);
      list.g(tmp$ret$16);
    }
     while (inductionVariable < 20);
  tmp_0.zn_1 = list;
  this.ao_1 = 90;
}
var Queen_instance;
function Queen_getInstance() {
  if (Queen_instance == null)
    new Queen();
  return Queen_instance;
}
function teeth($this, edge, out) {
  return new Shape(King$teeth$lambda(edge, out));
}
function King$teeth$lambda($edge, $out) {
  return function ($this$Shape) {
    var inductionVariable = 0;
    var tmp;
    if (inductionVariable <= 9) {
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var top = 32.0 + imul_0(i, 4);
        trace($this$Shape, listOf_0([to($edge / 100, top / 100), to(($edge + $out) / 100, (top + 1.2) / 100), to($edge / 100, (top + 3) / 100)]));
      }
       while (inductionVariable <= 9);
      tmp = Unit_instance;
    }
    return Unit_instance;
  };
}
function King() {
  King_instance = this;
  this.go_1 = poly('41.6,13 39.6,3.4 45.6,8 50,1.4 54.4,8 60.4,3.4 58.4,13 50,14.6');
  this.ho_1 = poly('50,1.4 54.4,8 60.4,3.4 58.4,13 50,14.6');
  this.io_1 = poly('41,24 41,14 45,11 55,11 59,14 59,24 57,17 50,15.6 43,17');
  this.jo_1 = poly('43,15 57,15 58,25 55.6,31 50,33.5 44.4,31 42,25');
  this.ko_1 = poly('51,15 57,15 58,25 55.6,31 50,33.5 52,26');
  this.lo_1 = poly('41.8,23 44.6,27.4 50,26.4 55.4,27.4 58.2,23 57,31.5 53,37 50,38.4 47,37 43,31.5');
  this.mo_1 = poly('41.8,23 44.6,27.4 50,26.4 50,38.4 47,37 43,31.5');
  this.no_1 = poly('47,29.6 53,29.6 51.6,31 48.4,31');
  this.oo_1 = poly('44,35 56,35 52,72 48,72');
  this.po_1 = poly('48,37 52,37 51.4,41 53.2,60 50,65 46.8,60 48.6,41');
  this.qo_1 = poly('27,42 44,35 48.6,68 47.5,121 27,126 31,84 28,62');
  this.ro_1 = poly('73,42 56,35 51.4,68 52.5,121 73,126 69,84 72,62');
  this.so_1 = poly('27,42 34,39 35,66 36,90 33,124.6 27,126 31,84 28,62');
  this.to_1 = poly('44,35 36,41 40,50 37.6,53 48.6,70');
  this.uo_1 = poly('56,35 64,41 60,50 62.4,53 51.4,70');
  this.vo_1 = poly('23,47 27,38 41,35 37,42 31,50');
  this.wo_1 = poly('77,47 73,38 59,35 63,42 69,50');
  this.xo_1 = poly('36,112 49,112 47.5,137 37.5,137');
  this.yo_1 = poly('51,112 64,112 62.5,137 52.5,137');
  this.zo_1 = poly('36.5,135 48,135 48,144 30,144 31,140');
  this.ap_1 = poly('52,135 63.5,135 69,140 70,144 52,144');
  this.bp_1 = poly('25,46 34,46 32,66 29.6,69 22,66 22.6,54');
  this.cp_1 = poly('22,65 30.4,66 38,80 32,85.6');
  this.dp_1 = poly('31.6,81 37.6,77.6 43,83 38,88 33,87');
  this.ep_1 = poly('75,46 66,46 69,66 73,69 79.4,66 78,54');
  this.fp_1 = poly('72,66 79.6,65 84,80 76.6,83');
  this.gp_1 = poly('73,75 73,34 77,28 83,28 87,34 87,75');
  this.hp_1 = poly('76,74 76,36 78.4,32 81.6,32 84,36 84,74');
  this.ip_1 = poly('71.6,71 88.4,71 90,75 88,81 72,81 70,75');
  this.jp_1 = poly('77.6,80 82.4,80 82.8,95 77.2,95');
  this.kp_1 = poly('75,80 85,80 86,84 85,90 75,90 74,84');
  this.lp_1 = teeth(this, 73.4, -3.8);
  this.mp_1 = teeth(this, 86.6, 3.8);
}
var King_instance;
function King_getInstance() {
  if (King_instance == null)
    new King();
  return King_instance;
}
function dome($this, cx, top, r, half) {
  return new Shape(Tower$Companion$dome$lambda(half, cx, r, top));
}
function dome$default($this, cx, top, r, half, $super) {
  half = half === VOID ? false : half;
  return dome($this, cx, top, r, half);
}
function Tower$Companion$dome$lambda($half, $cx, $r, $top) {
  return function ($this$Shape) {
    // Inline function 'kotlin.collections.map' call
    var this_0 = numberRangeToNumber($half ? 6 : 0, 12);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var inductionVariable = this_0.uc_1;
    var last = this_0.vc_1;
    if (inductionVariable <= last)
      do {
        var item = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var angle = 3.141592653589793 * (1 + item / 12.0);
        // Inline function 'kotlin.math.cos' call
        var tmp$ret$0 = Math.cos(angle);
        var tmp = ($cx + $r * tmp$ret$0) / 100;
        var tmp_0 = $top + $r;
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$1 = Math.sin(angle);
        var tmp$ret$2 = to(tmp, (tmp_0 + $r * tmp$ret$1) / 100);
        destination.g(tmp$ret$2);
      }
       while (!(item === last));
    var arc = destination;
    trace($this$Shape, plus(arc, listOf_0([to(($cx + $r) / 100, 1.41), to(($half ? $cx : $cx - $r) / 100, 1.41)])));
    return Unit_instance;
  };
}
function Companion_20() {
  Companion_instance_20 = this;
  this.np_1 = new Tower(listOf_0([to(poly('50,10 54,25 63,35 68,47 71,66 75,141 25,141 29,66 32,47 37,35 46,25'), 4), to(poly('50,10 54,25 63,35 68,47 71,66 75,141 50,141'), 2), to(poly('50,10 46,25 37,35 32,47 29,66 25,141 31,141 36,66 38,48 42,36 48,25'), 5)]), 57.0, 27.0, listOf(new Triple(50.0, 4.0, 12.0)), listOf_0([to(79.0, 22.0), to(127.0, 24.4)]), listOf_0([33.0, 38.0, 43.0, 54.0, 59.0, 64.0]), 83);
  this.op_1 = new Tower(listOf_0([to(poly('50,38 53,27 58,20 66,22 73,32 77,45 77,141 23,141 23,45 27,32 34,22 42,20 47,27'), 4), to(poly('50,38 53,27 58,20 66,22 73,32 77,45 77,141 50,141'), 2), to(poly('42,20 34,22 27,32 23,45 23,141 28,141 28,46 32,33 38,24'), 5)]), 59.0, 28.0, listOf_0([new Triple(40.0, 11.0, 21.0), new Triple(60.0, 11.0, 21.0)]), listOf_0([to(81.0, 27.0), to(127.0, 27.0)]), listOf_0([30.0, 35.0, 40.0, 45.0, 52.0, 57.0, 62.0, 67.0]), 85);
  this.pp_1 = new Tower(listOf_0([to(dome$default(this, 29.0, 62.0, 14.0), 4), to(dome$default(this, 71.0, 62.0, 14.0), 3), to(dome(this, 29.0, 62.0, 14.0, true), 3), to(dome(this, 71.0, 62.0, 14.0, true), 2), to(dome$default(this, 50.0, 15.0, 18.0), 5), to(dome(this, 50.0, 15.0, 18.0, true), 3)]), 46.0, 25.0, listOf(new Triple(50.0, 5.0, 16.0)), listOf_0([to(80.0, 18.0), to(127.0, 35.0)]), listOf_0([18.0, 23.0, 35.0, 40.0, 45.0, 52.0, 57.0, 62.0, 74.0, 79.0]), 84);
  this.qp_1 = new Tower(listOf_0([to(poly('50,9 77,54 66,88 71,141 29,141 34,88 23,54'), 4), to(poly('50,9 77,54 66,88 71,141 50,141'), 2), to(poly('50,9 23,54 40,54'), 6), to(poly('50,9 77,54 60,54'), 3), to(poly('23,54 34,88 42,88 40,54'), 5), to(poly('77,54 66,88 58,88 60,54'), 1)]), 55.0, 26.0, listOf(new Triple(50.0, 4.0, 11.0)), listOf_0([to(88.0, 16.4), to(127.0, 20.0)]), listOf_0([35.0, 40.0, 45.0, 52.0, 57.0, 62.0]), 92);
}
protoOf(Companion_20).rp = function (suit) {
  var tmp;
  switch (suit.i1_1) {
    case 0:
      tmp = this.np_1;
      break;
    case 1:
      tmp = this.op_1;
      break;
    case 2:
      tmp = this.pp_1;
      break;
    case 3:
      tmp = this.qp_1;
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  return tmp;
};
var Companion_instance_20;
function Companion_getInstance_20() {
  if (Companion_instance_20 == null)
    new Companion_20();
  return Companion_instance_20;
}
function Tower(parts, logoY, logoSize, masts, ledges, windows, windowsTop) {
  Companion_getInstance_20();
  this.sp_1 = parts;
  this.tp_1 = logoY;
  this.up_1 = logoSize;
  this.vp_1 = masts;
  this.wp_1 = ledges;
  this.xp_1 = windows;
  this.yp_1 = windowsTop;
}
function poly(points) {
  return new Shape(poly$lambda(points));
}
function mirrored(points) {
  return new Shape(mirrored$lambda(points));
}
function parse(points) {
  // Inline function 'kotlin.text.trim' call
  var tmp0 = toString_1(trim(isCharSequence(points) ? points : THROW_CCE()));
  // Inline function 'kotlin.text.split' call
  // Inline function 'kotlin.collections.map' call
  var this_0 = Regex_init_$Create$('\\s+').n7(tmp0, 0);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    // Inline function 'kotlin.let' call
    var it = split(item, [',']);
    // Inline function 'kotlin.text.toFloat' call
    var this_1 = it.q(0);
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = toDouble(this_1) / 100;
    // Inline function 'kotlin.text.toFloat' call
    var this_2 = it.q(1);
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$7 = toDouble(this_2);
    var tmp$ret$10 = to(tmp, tmp$ret$7 / 100);
    destination.g(tmp$ret$10);
  }
  return destination;
}
function tower$logo($this_tower, $suit, tower, size, ink) {
  return $this_tower.em(get_shape($suit), ink, 50 - size / 2, tower.tp_1 - size / 2, size / 100);
}
function spin$ease(t) {
  // Inline function 'kotlin.let' call
  var it = coerceIn_1(t, 0.0, 1.0);
  return it * it * (3 - 2 * it);
}
function portraitCard$lambda($card) {
  return function ($this$shifted) {
    figure($this$shifted, $card);
    return Unit_instance;
  };
}
function portraitCard$lambda_0($card) {
  return function ($this$shifted) {
    figure($this$shifted, $card);
    return Unit_instance;
  };
}
function portraitCard$lambda_1($card) {
  return function ($this$shifted) {
    figure($this$shifted, $card);
    return Unit_instance;
  };
}
function downtown$lambda($this_downtown, $base) {
  return function () {
    $this_downtown.im(City_getInstance().sm_1, alpha($this_downtown.wl(), 48), $base, 127.0);
    return Unit_instance;
  };
}
function jack$lambda$lambda$lambda($this_jack, $i) {
  return function () {
    $this_jack.em(Jack_getInstance().ar_1, alpha($this_jack.wl(), 96 - imul_0($i, 20) | 0), 38.0, 0.47999954, 0.84);
    return Unit_instance;
  };
}
function jack$lambda$lambda$lambda_0($this_jack) {
  return function () {
    $this_jack.em(Jack_getInstance().ar_1, $this_jack.wl(), 38.0, 0.47999954, 0.84);
    $this_jack.em(Jack_getInstance().br_1, $this_jack.nl_1, 38.0, 0.47999954, 0.84);
    $this_jack.em(Jack_getInstance().cr_1, mix_0($this_jack.q(0), $this_jack.nl_1, $this_jack.am(8)), 38.0, 0.47999954, 0.84);
    return Unit_instance;
  };
}
function jack$lambda$lambda($this_jack) {
  return function () {
    $this_jack.im(Jack_getInstance().qq_1, $this_jack.q(2));
    $this_jack.im(Jack_getInstance().rq_1, $this_jack.q(3));
    $this_jack.im(Jack_getInstance().gq_1, $this_jack.q(0));
    $this_jack.km(45.0, 58.0, 10.0, 1.4, alpha($this_jack.wl(), 192));
    $this_jack.km(45.0, 62.0, 10.0, 1.4, alpha($this_jack.wl(), 128));
    $this_jack.im(Jack_getInstance().lq_1, $this_jack.q(1));
    $this_jack.jm(46.5, 77.4, 7.0, 3.4, mix_0($this_jack.q(4), $this_jack.wl(), $this_jack.am(1)), 0.6);
    $this_jack.im(Jack_getInstance().hq_1, $this_jack.q(5));
    $this_jack.im(Jack_getInstance().iq_1, $this_jack.q(3));
    $this_jack.km(35.0, 71.0, 11.0, 1.5, $this_jack.wl());
    $this_jack.km(54.0, 71.0, 11.0, 1.5, $this_jack.wl());
    $this_jack.im(Jack_getInstance().fq_1, $this_jack.q(3));
    $this_jack.im(Jack_getInstance().jq_1, $this_jack.q(6));
    $this_jack.im(Jack_getInstance().kq_1, $this_jack.q(4));
    $this_jack.im(Jack_getInstance().bq_1, $this_jack.q(6));
    $this_jack.im(Jack_getInstance().cq_1, $this_jack.q(5));
    $this_jack.im(Jack_getInstance().eq_1, $this_jack.q(0));
    $this_jack.im(Jack_getInstance().dq_1, $this_jack.q(0));
    var sweep = 42 + 15 * $this_jack.am(2);
    var inductionVariable = 0;
    var tmp;
    if (inductionVariable <= 5) {
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var left = 43.0 + i * 2.5;
        // Inline function 'kotlin.math.abs' call
        var x = left + 1 - sweep;
        var tmp$ret$0 = Math.abs(x);
        var near = coerceIn_1(1 - tmp$ret$0 / 6, 0.0, 1.0);
        $this_jack.km(left, 25.2, 1.9, 2.2, mix_0($this_jack.q(2), $this_jack.nl_1, near));
      }
       while (inductionVariable <= 5);
      tmp = Unit_instance;
    }
    $this_jack.im(Jack_getInstance().zp_1, $this_jack.wl());
    $this_jack.im(Jack_getInstance().aq_1, $this_jack.nl_1);
    $this_jack.im(Jack_getInstance().mq_1, $this_jack.q(4));
    $this_jack.im(Jack_getInstance().nq_1, $this_jack.q(6));
    $this_jack.im(Jack_getInstance().oq_1, $this_jack.q(1));
    $this_jack.mm(26.5, 65.5, 1.8, $this_jack.wl());
    $this_jack.km(20.4, 57.0, 5.6, 1.2, $this_jack.q(2));
    $this_jack.km(21.4, 60.4, 5.6, 1.2, $this_jack.q(2));
    var angle = spin($this_jack, $this_jack.hl_1);
    var speed = angle - spin($this_jack, $this_jack.hl_1 - 0.05);
    var tmp_0;
    // Inline function 'kotlin.math.abs' call
    if (Math.abs(speed) > 8) {
      var inductionVariable_0 = 3;
      var tmp_1;
      if (1 <= inductionVariable_0) {
        do {
          var i_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + -1 | 0;
          var tmp_2 = angle - speed * i_0 * 0.3;
          $this_jack.om(20.0, 45.0, tmp_2, jack$lambda$lambda$lambda($this_jack, i_0));
        }
         while (1 <= inductionVariable_0);
        tmp_1 = Unit_instance;
      }
      tmp_0 = tmp_1;
    }
    var tmp_3;
    // Inline function 'kotlin.math.abs' call
    if (Math.abs(speed) > 20) {
      $this_jack.lm(20.0, 45.0, 15.5, 0.8, alpha($this_jack.wl(), 112));
      tmp_3 = Unit_instance;
    }
    $this_jack.om(20.0, 45.0, angle, jack$lambda$lambda$lambda_0($this_jack));
    $this_jack.im(Jack_getInstance().pq_1, $this_jack.q(5));
    return Unit_instance;
  };
}
function jack$lambda($this_jack) {
  return function () {
    var breath = $this_jack.am(2) * 0.9;
    $this_jack.im(Jack_getInstance().tq_1, $this_jack.q(2));
    $this_jack.im(Jack_getInstance().sq_1, $this_jack.q(3));
    $this_jack.im(Jack_getInstance().uq_1, $this_jack.q(4));
    $this_jack.im(Jack_getInstance().vq_1, $this_jack.q(6));
    $this_jack.im(Jack_getInstance().wq_1, $this_jack.q(4));
    $this_jack.km(37.5, 111.0, 7.0, 1.6, $this_jack.wl());
    $this_jack.km(58.5, 111.0, 7.0, 1.6, $this_jack.wl());
    $this_jack.im(Jack_getInstance().yq_1, $this_jack.q(4));
    $this_jack.im(Jack_getInstance().xq_1, $this_jack.q(6));
    var _iterator__ex2g4s = listOf_0([to(29.0, 18.0), to(57.5, 18.5)]).i();
    while (_iterator__ex2g4s.j()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.k();
      var left = _destruct__k2r9zo.z6();
      var w = _destruct__k2r9zo.a7();
      $this_jack.km(left, 142.4, w, 1.8, mix_0($this_jack.q(3), $this_jack.wl(), 0.5 + $this_jack.am(2) / 2));
    }
    $this_jack.im(Jack_getInstance().zq_1, $this_jack.q(1));
    $this_jack.km(62.0, 90.0, 8.0, 1.6, $this_jack.wl());
    $this_jack.xl(breath, jack$lambda$lambda($this_jack));
    return Unit_instance;
  };
}
function queen$lambda$lambda($this_queen) {
  return function () {
    $this_queen.im(Queen_getInstance().vm_1, $this_queen.q(4));
    return Unit_instance;
  };
}
function queen$lambda$lambda_0($this_queen) {
  return function () {
    $this_queen.im(Queen_getInstance().wm_1, $this_queen.q(2));
    return Unit_instance;
  };
}
function queen$lambda($this_queen, $sway) {
  return function () {
    $this_queen.om(39.0, 13.0, $sway, queen$lambda$lambda($this_queen));
    var tmp = $sway * 0.8;
    $this_queen.om(61.0, 13.0, tmp, queen$lambda$lambda_0($this_queen));
    $this_queen.im(Queen_getInstance().um_1, $this_queen.q(2));
    $this_queen.mm(39.0, 11.5, 5.4, $this_queen.q(5));
    $this_queen.mm(61.0, 11.5, 5.4, $this_queen.q(3));
    return Unit_instance;
  };
}
function queen$lambda$lambda_1($this_queen) {
  return function () {
    $this_queen.im(Queen_getInstance().sn_1, $this_queen.q(3));
    $this_queen.km(20.6, 52.6, 5.8, 1.2, $this_queen.wl());
    $this_queen.im(Queen_getInstance().tn_1, $this_queen.q(6));
    return Unit_instance;
  };
}
function queen$lambda_0($this_queen) {
  return function () {
    $this_queen.im(Queen_getInstance().gn_1, $this_queen.q(2));
    $this_queen.im(Queen_getInstance().hn_1, $this_queen.q(1));
    var inductionVariable = 0;
    var tmp;
    if (inductionVariable <= 6) {
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.math.abs' call
        var x = $this_queen.cm(3) * 9 - 1 - i;
        var tmp$ret$0 = Math.abs(x);
        var lit = coerceIn_1(1 - tmp$ret$0 / 1.8, 0.0, 1.0);
        $this_queen.km(49.2, 52.0 + i * 3.8, 1.6, 2.8, mix_0($this_queen.q(4), $this_queen.nl_1, lit));
      }
       while (inductionVariable <= 6);
      tmp = Unit_instance;
    }
    $this_queen.km(43.6, 70.0, 4.0, 1.1, $this_queen.wl());
    $this_queen.km(52.4, 70.0, 4.0, 1.1, $this_queen.wl());
    $this_queen.im(Queen_getInstance().ln_1, $this_queen.q(5));
    $this_queen.jm(46.8, 79.8, 6.4, 3.4, $this_queen.q(0), 0.8);
    $this_queen.mm(50.0, 81.5, 1.1, $this_queen.wl());
    $this_queen.im(Queen_getInstance().in_1, $this_queen.q(5));
    $this_queen.im(Queen_getInstance().jn_1, $this_queen.q(3));
    $this_queen.km(36.0, 57.4, 9.4, 1.4, $this_queen.wl());
    $this_queen.km(54.6, 57.4, 9.4, 1.4, $this_queen.wl());
    $this_queen.im(Queen_getInstance().fn_1, $this_queen.q(5));
    $this_queen.im(Queen_getInstance().kn_1, $this_queen.q(6));
    $this_queen.im(Queen_getInstance().xm_1, $this_queen.q(6));
    $this_queen.im(Queen_getInstance().ym_1, $this_queen.q(5));
    $this_queen.im(Queen_getInstance().en_1, $this_queen.wl());
    var tmp_0;
    var containsArg = $this_queen.hl_1;
    if (2.3 <= containsArg ? containsArg <= 2.42 : false) {
      $this_queen.km(43.8, 25.4, 4.6, 0.9, $this_queen.q(0));
      $this_queen.km(51.6, 25.4, 4.6, 0.9, $this_queen.q(0));
      tmp_0 = Unit_instance;
    } else {
      $this_queen.im(Queen_getInstance().cn_1, $this_queen.q(0));
      $this_queen.im(Queen_getInstance().dn_1, $this_queen.q(0));
      $this_queen.mm(46.2, 25.4, 1.0, $this_queen.wl());
      $this_queen.mm(53.8, 25.4, 1.0, $this_queen.wl());
      tmp_0 = Unit_instance;
    }
    $this_queen.im(Queen_getInstance().zm_1, $this_queen.q(3));
    $this_queen.im(Queen_getInstance().an_1, $this_queen.wl());
    $this_queen.im(Queen_getInstance().bn_1, $this_queen.q(0));
    var iterator = listOf_0([to(43.0, 6.0), to(50.0, 3.0), to(57.0, 6.0)]).i();
    var index = 0;
    while (iterator.j()) {
      var i_0 = index;
      index = index + 1 | 0;
      var aerial = iterator.k();
      $this_queen.km(aerial.x6_1 - 0.7, aerial.y6_1, 1.4, 14 - aerial.y6_1, $this_queen.q(6));
      $this_queen.nm(aerial.x6_1, aerial.y6_1, 1.4, mix_0($this_queen.wl(), $this_queen.nl_1, $this_queen.zl(4, i_0 * 0.33)));
    }
    $this_queen.im(Queen_getInstance().un_1, $this_queen.q(4));
    $this_queen.im(Queen_getInstance().vn_1, $this_queen.q(2));
    $this_queen.im(Queen_getInstance().rn_1, $this_queen.q(6));
    var tmp_1 = -28.0;
    $this_queen.om(26.5, 61.0, tmp_1, queen$lambda$lambda_1($this_queen));
    $this_queen.km(76.0, 56.6, 1.2, 5.0, $this_queen.wl());
    $this_queen.im(Queen_getInstance().wn_1, $this_queen.q(5));
    $this_queen.nm(11.0, 43.4, 2.4 + 1.2 * $this_queen.dm(1), $this_queen.nl_1);
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index_0 = 0;
    var _iterator__ex2g4s = Queen_getInstance().xn_1.i();
    while (_iterator__ex2g4s.j()) {
      var item = _iterator__ex2g4s.k();
      var _unary__edvuaz = index_0;
      index_0 = _unary__edvuaz + 1 | 0;
      var i_1 = checkIndexOverflow(_unary__edvuaz);
      if ($this_queen.dm(10 + i_1 | 0) > 0.45) {
        $this_queen.im(item, $this_queen.nl_1, 11.0, 43.4);
      }
    }
    return Unit_instance;
  };
}
function king$lambda$lambda($this_king, $revving) {
  return function () {
    var chain = $this_king.cm($revving ? 48 : 24) * 4;
    $this_king.im(King_getInstance().lp_1, $this_king.q(6), VOID, 4 - chain);
    $this_king.im(King_getInstance().mp_1, $this_king.q(6), VOID, chain);
    $this_king.im(King_getInstance().gp_1, $this_king.q(5));
    $this_king.im(King_getInstance().hp_1, $this_king.q(0));
    var inductionVariable = 0;
    var tmp;
    if (inductionVariable <= 4) {
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.math.abs' call
        var x = $this_king.cm(3) * 7 - 1 - (4 - i | 0);
        var tmp$ret$0 = Math.abs(x);
        var lit = coerceIn_1(1 - tmp$ret$0 / 1.6, 0.0, 1.0);
        $this_king.jm(77.8, 37.0 + imul_0(i, 7), 4.4, 4.8, mix_0($this_king.q(2), $this_king.wl(), $revving ? 1.0 : 0.25 + 0.75 * lit), 0.8);
      }
       while (inductionVariable <= 4);
      tmp = Unit_instance;
    }
    $this_king.im(King_getInstance().jp_1, $this_king.q(0));
    $this_king.im(King_getInstance().ip_1, $this_king.q(5));
    var inductionVariable_0 = 0;
    var tmp_0;
    if (inductionVariable_0 <= 2) {
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        $this_king.km(74.0 + i_0 * 4.6, 74.0, 2.6, 4.6, mix_0($this_king.q(1), $this_king.wl(), $revving ? $this_king.dm(5 + i_0 | 0) : 0.2));
      }
       while (inductionVariable_0 <= 2);
      tmp_0 = Unit_instance;
    }
    var tmp_1;
    if ($revving) {
      var inductionVariable_1 = 0;
      var tmp_2;
      if (inductionVariable_1 <= 7) {
        do {
          var i_1 = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          var fly = ($this_king.dm(30 + i_1 | 0) * 0.7 + $this_king.bm(8, i_1 * 0.13)) % 1;
          var tmp_3 = 80 + (i_1 - 3.5) * (1.5 + fly * 2.2);
          var tmp_4 = 30 - fly * 6;
          // Inline function 'kotlin.math.abs' call
          var x_0 = i_1 - 3.5;
          var tmp$ret$1 = Math.abs(x_0);
          $this_king.mm(tmp_3, tmp_4 + tmp$ret$1 * fly * 3, 0.9 * (1.3 - fly), $this_king.nl_1);
        }
         while (inductionVariable_1 <= 7);
        tmp_2 = Unit_instance;
      }
      tmp_1 = tmp_2;
    }
    $this_king.im(King_getInstance().kp_1, $this_king.q(6));
    var inductionVariable_2 = 0;
    var tmp_5;
    if (inductionVariable_2 <= 3) {
      do {
        var i_2 = inductionVariable_2;
        inductionVariable_2 = inductionVariable_2 + 1 | 0;
        $this_king.km(76.0 + i_2 * 2.4, 82.0, 1.2, 6.4, $this_king.q(3));
      }
       while (inductionVariable_2 <= 3);
      tmp_5 = Unit_instance;
    }
    return Unit_instance;
  };
}
function king$lambda($this_king, $revving) {
  return function () {
    $this_king.im(King_getInstance().oo_1, $this_king.q(6));
    $this_king.im(King_getInstance().po_1, $this_king.wl());
    var inductionVariable = 0;
    var tmp;
    if (inductionVariable <= 3) {
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        $this_king.km(48.6, 42 + ($this_king.cm(2) * 5 + imul_0(i, 5)) % 19, 2.8, 1.2, $this_king.nl_1);
      }
       while (inductionVariable <= 3);
      tmp = Unit_instance;
    }
    $this_king.im(King_getInstance().ro_1, $this_king.q(2));
    $this_king.im(King_getInstance().qo_1, $this_king.q(3));
    $this_king.im(King_getInstance().so_1, $this_king.q(4));
    $this_king.im(King_getInstance().uo_1, $this_king.q(3));
    $this_king.im(King_getInstance().to_1, $this_king.q(5));
    var inductionVariable_0 = 0;
    var tmp_0;
    if (inductionVariable_0 <= 2) {
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        $this_king.mm(45.6, 76.0 + imul_0(i_0, 8), 1.1, $this_king.wl());
      }
       while (inductionVariable_0 <= 2);
      tmp_0 = Unit_instance;
    }
    $this_king.km(27.6, 121.8, 20.0, 1.4, alpha($this_king.wl(), 192));
    $this_king.km(52.4, 121.8, 20.0, 1.4, alpha($this_king.wl(), 192));
    $this_king.km(38.6, 57.0, 5.0, 1.2, $this_king.wl());
    $this_king.im(King_getInstance().bp_1, $this_king.q(5));
    $this_king.im(King_getInstance().cp_1, $this_king.q(4));
    $this_king.im(King_getInstance().dp_1, $this_king.q(6));
    $this_king.km(32.4, 79.0, 5.0, 1.4, $this_king.wl());
    $this_king.im(King_getInstance().wo_1, $this_king.q(3));
    $this_king.im(King_getInstance().vo_1, $this_king.q(6));
    $this_king.im(King_getInstance().jo_1, $this_king.q(6));
    $this_king.im(King_getInstance().ko_1, $this_king.q(5));
    $this_king.im(King_getInstance().lo_1, $this_king.q(1));
    $this_king.im(King_getInstance().mo_1, $this_king.q(2));
    $this_king.im(King_getInstance().no_1, $this_king.q(0));
    $this_king.im(King_getInstance().io_1, $this_king.q(0));
    $this_king.km(43.6, 20.2, 5.4, 1.2, $this_king.q(0));
    $this_king.km(51.0, 20.2, 5.4, 1.2, $this_king.q(0));
    $this_king.km(44.4, 22.0, 3.6, 1.5, $this_king.q(0));
    $this_king.mm(53.8, 22.6, 2.5, $this_king.q(0));
    $this_king.nm(53.8, 22.6, 1.3, mix_0($this_king.wl(), $this_king.nl_1, $this_king.am(2)));
    $this_king.im(King_getInstance().go_1, $this_king.q(6));
    $this_king.im(King_getInstance().ho_1, $this_king.q(4));
    var iterator = listOf_0([to(39.6, 3.6), to(50.0, 1.8), to(60.4, 3.6)]).i();
    var index = 0;
    while (iterator.j()) {
      var i_1 = index;
      index = index + 1 | 0;
      var tip = iterator.k();
      $this_king.mm(tip.x6_1, tip.y6_1, 1.4, mix_0($this_king.wl(), $this_king.nl_1, $this_king.zl(2, i_1 * 0.33)));
    }
    var inductionVariable_1 = 0;
    var tmp_1;
    if (inductionVariable_1 <= 3) {
      do {
        var i_2 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        $this_king.mm(45.5 + i_2 * 3.0, 11.2, 0.9, $this_king.wl());
      }
       while (inductionVariable_1 <= 3);
      tmp_1 = Unit_instance;
    }
    $this_king.im(King_getInstance().ep_1, $this_king.q(3));
    var shake = $revving ? ($this_king.dm(1) - 0.5) * 2.6 : 0.0;
    var tmp_2 = 7.0 + ($this_king.am(1) - 0.5) * 3 + shake;
    $this_king.om(80.0, 85.0, tmp_2, king$lambda$lambda($this_king, $revving));
    $this_king.im(King_getInstance().fp_1, $this_king.q(4));
    var inductionVariable_2 = 0;
    var tmp_3;
    if (inductionVariable_2 <= 2) {
      do {
        var i_3 = inductionVariable_2;
        inductionVariable_2 = inductionVariable_2 + 1 | 0;
        var rise = $this_king.bm(3, i_3 / 3.0);
        $this_king.mm(68 - rise * 5 + i_3, 76 - rise * 16, 1.2 + rise * 2.4, alpha($this_king.q(6), numberToInt(80 * (1 - rise))));
      }
       while (inductionVariable_2 <= 2);
      tmp_3 = Unit_instance;
    }
    return Unit_instance;
  };
}
function poly$lambda($points) {
  return function ($this$Shape) {
    trace($this$Shape, parse($points));
    return Unit_instance;
  };
}
function mirrored$lambda($points) {
  return function ($this$Shape) {
    // Inline function 'kotlin.collections.map' call
    var this_0 = parse($points);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.i();
    while (_iterator__ex2g4s.j()) {
      var item = _iterator__ex2g4s.k();
      var px = item.z6();
      var py = item.a7();
      var tmp$ret$0 = to(1 - px, py);
      destination.g(tmp$ret$0);
    }
    trace($this$Shape, destination);
    return Unit_instance;
  };
}
function get_LEFT_PALM() {
  _init_properties_Road_kt__s1b1kw();
  return LEFT_PALM;
}
var LEFT_PALM;
function get_RIGHT_PALM() {
  _init_properties_Road_kt__s1b1kw();
  return RIGHT_PALM;
}
var RIGHT_PALM;
function get_RAYS() {
  _init_properties_Road_kt__s1b1kw();
  return RAYS;
}
var RAYS;
function palmShapes(lean) {
  _init_properties_Road_kt__s1b1kw();
  var crownX = 0.5 + 0.07 * lean;
  var crownY = 0.3;
  // Inline function 'kotlin.collections.map' call
  var this_0 = numberRangeToNumber(0, 12);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var inductionVariable = this_0.uc_1;
  var last = this_0.vc_1;
  if (inductionVariable <= last)
    do {
      var item = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var t = item / 12.0;
      var tmp$ret$0 = to(100 * (0.5 - 0.03 * lean + 0.1 * t * t * lean), 100 * (1 - (1 - crownY) * t));
      destination.g(tmp$ret$0);
    }
     while (!(item === last));
  var spine = destination;
  var leaves = new Shape(palmShapes$lambda(crownX, crownY));
  var tmp = ribbon(spine, palmShapes$lambda_0);
  return new Triple(tmp, ribbon(spine, palmShapes$lambda_1), leaves);
}
function backdrop(_this__u8e3s4, w, h, center, time) {
  _init_properties_Road_kt__s1b1kw();
  var horizon = h * 0.74;
  var floor = h - horizon;
  _this__u8e3s4.cj(0.0, 0.0, w, horizon, 0.0, -16055264, -11922855);
  var r = h * 0.34;
  var top = horizon - r * 1.25;
  _this__u8e3s4.cj(center - r, top, 2 * r, 2 * r, r, alpha(-14003, 192), alpha(-1035892, 192));
  var inductionVariable = 0;
  if (inductionVariable <= 5)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var y = top + r * (0.45 + i * 0.15);
      _this__u8e3s4.aj(center - r, y, 2 * r, r * (0.02 + i * 0.012), 0.0, mix_0(-16055264, -11922855, y / horizon));
    }
     while (inductionVariable <= 5);
  _this__u8e3s4.cj(0.0, horizon, w, floor, 0.0, -15071181, -16055264);
  var line = h * 0.003;
  _this__u8e3s4.bj(get_RAYS(), center - w, horizon, 2 * w, alpha(-7722338, 176));
  var travelled = time % 4.0 / 4.0 * 3.6;
  var distance = 1 + 0.59999996 - travelled % 0.59999996;
  while (distance < 15.0) {
    var near = 1 - distance / 15.0;
    _this__u8e3s4.aj(0.0, horizon + floor / distance, w, line * (0.4 + 1.1 / distance), 0.0, alpha(-7722338, numberToInt(255 * near)));
    distance = distance + 0.59999996;
  }
  _this__u8e3s4.aj(0.0, horizon - line, w, line * 2, 0.0, -41816);
  var i_0 = numberToInt(15.0 / 3.6 * 2);
  while (i_0 >= 0) {
    distance = 0.7 + i_0 * 3.6 / 2 + (3.6 - travelled);
    if (distance < 15.0) {
      var side = (i_0 % 2 | 0) === 0 ? -1 : 1;
      palm(_this__u8e3s4, center + side * w * 0.8 / distance, horizon + floor / distance, h * 1.5 / distance, side, coerceAtMost_0((15.0 - distance) / 4, 1.0));
    }
    i_0 = i_0 - 1 | 0;
  }
}
function palm(_this__u8e3s4, x, foot, height, side, strength) {
  _init_properties_Road_kt__s1b1kw();
  var left = x - height / 2;
  var top = foot - height;
  var _destruct__k2r9zo = side < 0 ? get_LEFT_PALM() : get_RIGHT_PALM();
  var trunk = _destruct__k2r9zo.z6();
  var halo = _destruct__k2r9zo.a7();
  var leaves = _destruct__k2r9zo.zd();
  _this__u8e3s4.bj(halo, left, top, height, palm$ink(strength, -41816, 56));
  _this__u8e3s4.bj(trunk, left, top, height, palm$ink(strength, -41816, 208));
  _this__u8e3s4.bj(leaves, left - height * 0.03, top - height * 0.02, height * 1.06, palm$ink(strength, -12717313, 48));
  _this__u8e3s4.bj(leaves, left, top, height, palm$ink(strength, -12717313, 208));
}
function palm$ink($strength, color, alpha_0) {
  return alpha(color, numberToInt(alpha_0 * $strength));
}
function RAYS$lambda($this$Shape) {
  _init_properties_Road_kt__s1b1kw();
  var inductionVariable = -30;
  if (inductionVariable <= 30)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var x = 0.5 + i * 0.06;
      $this$Shape.dr(0.5, 0.0);
      $this$Shape.er(x + 0.0015, 0.25);
      $this$Shape.er(x - 0.0015, 0.25);
      $this$Shape.fr();
    }
     while (inductionVariable <= 30);
  return Unit_instance;
}
function invoke$along(crownX, length, angle, crownY, t) {
  // Inline function 'kotlin.math.cos' call
  var tmp = crownX + length * Math.cos(angle) * t;
  // Inline function 'kotlin.math.sin' call
  var tmp$ret$1 = Math.sin(angle);
  return to(tmp, crownY - length * tmp$ret$1 * t * 0.75 + 0.2 * t * t);
}
function palmShapes$lambda($crownX, $crownY) {
  return function ($this$Shape) {
    var _iterator__ex2g4s = listOf_0([to(-28.0, 0.36), to(8.0, 0.4), to(42.0, 0.34), to(78.0, 0.26), to(112.0, 0.27), to(146.0, 0.35), to(176.0, 0.4), to(208.0, 0.35)]).i();
    while (_iterator__ex2g4s.j()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.k();
      var degrees = _destruct__k2r9zo.z6();
      var length = _destruct__k2r9zo.a7();
      var angle = degrees * 3.141592653589793 / 180;
      // Inline function 'kotlin.collections.map' call
      var this_0 = numberRangeToNumber(0, 8);
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
      var inductionVariable = this_0.uc_1;
      var last = this_0.vc_1;
      if (inductionVariable <= last)
        do {
          var item = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var it = item;
          var tmp$ret$0 = invoke$along($crownX, length, angle, $crownY, it / 8.0);
          destination.g(tmp$ret$0);
        }
         while (!(item === last));
      var upper = destination;
      // Inline function 'kotlin.collections.map' call
      var this_1 = downTo(15, 1);
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
      var inductionVariable_0 = this_1.uc_1;
      var last_0 = this_1.vc_1;
      var step = this_1.wc_1;
      if (step > 0 && inductionVariable_0 <= last_0 || (step < 0 && last_0 <= inductionVariable_0))
        do {
          var item_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + step | 0;
          var i = item_0;
          var t = i / 16.0;
          var _destruct__k2r9zo_0 = invoke$along($crownX, length, angle, $crownY, t);
          var px = _destruct__k2r9zo_0.z6();
          var py = _destruct__k2r9zo_0.a7();
          var tmp;
          if ((i % 2 | 0) === 0) {
            // Inline function 'kotlin.math.sin' call
            var x = 3.141592653589793 * (t * 0.8 + 0.15);
            tmp = 0.055 * Math.sin(x) + 0.012;
          } else {
            tmp = 0.01;
          }
          var depth = tmp;
          var tmp$ret$4 = to(px, py + depth);
          destination_0.g(tmp$ret$4);
        }
         while (!(item_0 === last_0));
      var lower = destination_0;
      trace($this$Shape, plus(upper, lower));
    }
    return Unit_instance;
  };
}
function palmShapes$lambda_0(it) {
  _init_properties_Road_kt__s1b1kw();
  return 3.2 - 0.13 * it;
}
function palmShapes$lambda_1(it) {
  _init_properties_Road_kt__s1b1kw();
  return 7.0 - 0.25 * it;
}
var properties_initialized_Road_kt_plgg7y;
function _init_properties_Road_kt__s1b1kw() {
  if (!properties_initialized_Road_kt_plgg7y) {
    properties_initialized_Road_kt_plgg7y = true;
    LEFT_PALM = palmShapes(1);
    RIGHT_PALM = palmShapes(-1);
    RAYS = new Shape(RAYS$lambda);
  }
}
function get_HEART() {
  _init_properties_Shape_kt__4opktr();
  return HEART;
}
var HEART;
function get_SPADE() {
  _init_properties_Shape_kt__4opktr();
  return SPADE;
}
var SPADE;
function get_DIAMOND() {
  _init_properties_Shape_kt__4opktr();
  return DIAMOND;
}
var DIAMOND;
function get_CLUB() {
  _init_properties_Shape_kt__4opktr();
  return CLUB;
}
var CLUB;
function Shape$top$3$1($top) {
  this.gr_1 = $top;
}
protoOf(Shape$top$3$1).dr = function (x, y) {
  // Inline function 'kotlin.comparisons.minOf' call
  var a = this.gr_1._v;
  var tmp$ret$0 = Math.min(a, y);
  this.gr_1._v = tmp$ret$0;
};
protoOf(Shape$top$3$1).er = function (x, y) {
  // Inline function 'kotlin.comparisons.minOf' call
  var a = this.gr_1._v;
  var tmp$ret$0 = Math.min(a, y);
  this.gr_1._v = tmp$ret$0;
};
protoOf(Shape$top$3$1).hr = function (x1, y1, x2, y2, x, y) {
  this.gr_1._v = minOf(this.gr_1._v, new Float32Array([y1, y2, y]));
};
protoOf(Shape$top$3$1).fr = function () {
  return Unit_instance;
};
function Shape$top$delegate$lambda(this$0) {
  return function () {
    var top = {_v: 3.4028235E38};
    this$0.ir(new Shape$top$3$1(top));
    return top._v;
  };
}
function Shape$_get_top_$ref_irhgq0() {
  return function (p0) {
    return p0.hm();
  };
}
function Shape(build) {
  this.fm_1 = build;
  var tmp = this;
  tmp.gm_1 = lazy(Shape$top$delegate$lambda(this));
}
protoOf(Shape).ir = function (pen) {
  return this.fm_1(pen);
};
protoOf(Shape).hm = function () {
  var tmp0 = this.gm_1;
  var tmp = KProperty1;
  // Inline function 'kotlin.getValue' call
  getPropertyCallableRef('top', 1, tmp, Shape$_get_top_$ref_irhgq0(), null);
  return tmp0.d1();
};
function trace(_this__u8e3s4, points) {
  _init_properties_Shape_kt__4opktr();
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index = 0;
  var _iterator__ex2g4s = points.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var i = checkIndexOverflow(_unary__edvuaz);
    var px = item.z6();
    var py = item.a7();
    if (i === 0) {
      _this__u8e3s4.dr(px, py);
    } else {
      _this__u8e3s4.er(px, py);
    }
  }
  _this__u8e3s4.fr();
}
function ribbon(points, width) {
  _init_properties_Shape_kt__4opktr();
  return new Shape(ribbon$lambda(points, width));
}
function circle(_this__u8e3s4, x, y, r) {
  _init_properties_Shape_kt__4opktr();
  var k = r * 0.5523;
  _this__u8e3s4.dr(x - r, y);
  _this__u8e3s4.hr(x - r, y - k, x - k, y - r, x, y - r);
  _this__u8e3s4.hr(x + k, y - r, x + r, y - k, x + r, y);
  _this__u8e3s4.hr(x + r, y + k, x + k, y + r, x, y + r);
  _this__u8e3s4.hr(x - k, y + r, x - r, y + k, x - r, y);
  _this__u8e3s4.fr();
}
function get_shape(_this__u8e3s4) {
  _init_properties_Shape_kt__4opktr();
  var tmp;
  switch (_this__u8e3s4.i1_1) {
    case 1:
      tmp = get_HEART();
      break;
    case 0:
      tmp = get_SPADE();
      break;
    case 2:
      tmp = get_CLUB();
      break;
    case 3:
      tmp = get_DIAMOND();
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  return tmp;
}
function HEART$lambda($this$Shape) {
  _init_properties_Shape_kt__4opktr();
  $this$Shape.dr(0.5, 0.95);
  $this$Shape.hr(0.5, 0.95, 0.02, 0.6, 0.02, 0.3);
  $this$Shape.hr(0.02, 0.12, 0.15, 0.04, 0.27, 0.04);
  $this$Shape.hr(0.4, 0.04, 0.47, 0.12, 0.5, 0.22);
  $this$Shape.hr(0.53, 0.12, 0.6, 0.04, 0.73, 0.04);
  $this$Shape.hr(0.85, 0.04, 0.98, 0.12, 0.98, 0.3);
  $this$Shape.hr(0.98, 0.6, 0.5, 0.95, 0.5, 0.95);
  $this$Shape.fr();
  return Unit_instance;
}
function SPADE$lambda($this$Shape) {
  _init_properties_Shape_kt__4opktr();
  $this$Shape.dr(0.5, 0.02);
  $this$Shape.hr(0.5, 0.02, 0.97, 0.36, 0.97, 0.6);
  $this$Shape.hr(0.97, 0.77, 0.85, 0.84, 0.74, 0.84);
  $this$Shape.hr(0.65, 0.84, 0.58, 0.79, 0.54, 0.72);
  $this$Shape.er(0.65, 0.98);
  $this$Shape.er(0.35, 0.98);
  $this$Shape.er(0.46, 0.72);
  $this$Shape.hr(0.42, 0.79, 0.35, 0.84, 0.26, 0.84);
  $this$Shape.hr(0.15, 0.84, 0.03, 0.77, 0.03, 0.6);
  $this$Shape.hr(0.03, 0.36, 0.5, 0.02, 0.5, 0.02);
  $this$Shape.fr();
  return Unit_instance;
}
function DIAMOND$lambda($this$Shape) {
  _init_properties_Shape_kt__4opktr();
  $this$Shape.dr(0.5, 0.0);
  $this$Shape.er(0.9, 0.5);
  $this$Shape.er(0.5, 1.0);
  $this$Shape.er(0.1, 0.5);
  $this$Shape.fr();
  return Unit_instance;
}
function CLUB$lambda($this$Shape) {
  _init_properties_Shape_kt__4opktr();
  circle($this$Shape, 0.5, 0.25, 0.23);
  circle($this$Shape, 0.25, 0.6, 0.23);
  circle($this$Shape, 0.75, 0.6, 0.23);
  $this$Shape.dr(0.4, 0.4);
  $this$Shape.er(0.6, 0.4);
  $this$Shape.er(0.54, 0.7);
  $this$Shape.er(0.65, 0.98);
  $this$Shape.er(0.35, 0.98);
  $this$Shape.er(0.46, 0.7);
  $this$Shape.fr();
  return Unit_instance;
}
function ribbon$lambda($points, $width) {
  return function ($this$Shape) {
    // Inline function 'kotlin.collections.mutableListOf' call
    var left = ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.mutableListOf' call
    var right = ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s = $points.i();
    while (_iterator__ex2g4s.j()) {
      var item = _iterator__ex2g4s.k();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var i = checkIndexOverflow(_unary__edvuaz);
      var px = item.z6();
      var py = item.a7();
      // Inline function 'kotlin.comparisons.maxOf' call
      var b = i - 1 | 0;
      var tmp$ret$2 = Math.max(0, b);
      var _destruct__k2r9zo = $points.q(tmp$ret$2);
      var ax = _destruct__k2r9zo.z6();
      var ay = _destruct__k2r9zo.a7();
      var tmp0 = get_lastIndex_0($points);
      // Inline function 'kotlin.comparisons.minOf' call
      var b_0 = i + 1 | 0;
      var tmp$ret$3 = Math.min(tmp0, b_0);
      var _destruct__k2r9zo_0 = $points.q(tmp$ret$3);
      var bx = _destruct__k2r9zo_0.z6();
      var by = _destruct__k2r9zo_0.a7();
      var tmp0_0 = bx - ax;
      // Inline function 'kotlin.math.hypot' call
      var y = by - ay;
      var tmp$ret$4 = hypot(tmp0_0, y);
      var length = coerceAtLeast(tmp$ret$4, 0.001);
      var nx = -(by - ay) / length * $width(i) / 2;
      var ny = (bx - ax) / length * $width(i) / 2;
      // Inline function 'kotlin.collections.plusAssign' call
      var element = to((px + nx) / 100, (py + ny) / 100);
      left.g(element);
      // Inline function 'kotlin.collections.plusAssign' call
      var element_0 = to((px - nx) / 100, (py - ny) / 100);
      right.g(element_0);
    }
    trace($this$Shape, plus(left, reversed(right)));
    return Unit_instance;
  };
}
var properties_initialized_Shape_kt_9gfamn;
function _init_properties_Shape_kt__4opktr() {
  if (!properties_initialized_Shape_kt_9gfamn) {
    properties_initialized_Shape_kt_9gfamn = true;
    HEART = new Shape(HEART$lambda);
    SPADE = new Shape(SPADE$lambda);
    DIAMOND = new Shape(DIAMOND$lambda);
    CLUB = new Shape(CLUB$lambda);
  }
}
function Shard(outline, random) {
  this.jr_1 = outline;
  var tmp = this;
  // Inline function 'kotlin.collections.map' call
  var this_0 = this.jr_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var tmp$ret$0 = item.x6_1;
    destination.g(tmp$ret$0);
  }
  tmp.kr_1 = average_0(destination);
  var tmp_0 = this;
  // Inline function 'kotlin.collections.map' call
  var this_1 = this.jr_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
  var _iterator__ex2g4s_0 = this_1.i();
  while (_iterator__ex2g4s_0.j()) {
    var item_0 = _iterator__ex2g4s_0.k();
    var tmp$ret$3 = item_0.y6_1;
    destination_0.g(tmp$ret$3);
  }
  tmp_0.lr_1 = average_0(destination_0);
  this.mr_1 = random.mc() * 160 - 80;
  this.nr_1 = 2 + 4 * random.mc();
  this.or_1 = 0.6 + 0.8 * random.mc();
  this.pr_1 = 0.12 * random.mc();
}
function distance($this, shard) {
  var tmp0 = shard.kr_1 - $this.sr_1;
  // Inline function 'kotlin.math.hypot' call
  var y = shard.lr_1 - $this.tr_1;
  return hypot(tmp0, y);
}
function onScreen($this, outline) {
  var tmp = Shatter$onScreen$lambda;
  var tmp_0 = Shatter$onScreen$lambda_0($this);
  var tmp_1 = Shatter$onScreen$lambda_1;
  var sides = listOf_0([tmp, tmp_0, tmp_1, Shatter$onScreen$lambda_2($this)]);
  // Inline function 'kotlin.collections.fold' call
  var accumulator = outline;
  var _iterator__ex2g4s = sides.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    var points = accumulator;
    // Inline function 'kotlin.collections.flatMap' call
    var tmp0 = get_indices(points);
    // Inline function 'kotlin.collections.flatMapTo' call
    var destination = ArrayList_init_$Create$();
    var inductionVariable = tmp0.uc_1;
    var last = tmp0.vc_1;
    if (inductionVariable <= last)
      do {
        var element_0 = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var i = element_0;
        var a = points.q(i);
        var b = points.q((i + 1 | 0) % points.l() | 0);
        var t = element(a) / (element(a) - element(b));
        var cut = to(a.x6_1 + (b.x6_1 - a.x6_1) * t, a.y6_1 + (b.y6_1 - a.y6_1) * t);
        // Inline function 'kotlin.takeIf' call
        var tmp_2;
        if (element(a) >= 0) {
          tmp_2 = a;
        } else {
          tmp_2 = null;
        }
        var tmp_3 = tmp_2;
        // Inline function 'kotlin.takeIf' call
        var tmp_4;
        if (element(a) * element(b) < 0) {
          tmp_4 = cut;
        } else {
          tmp_4 = null;
        }
        var tmp$ret$3 = tmp_4;
        var list = listOfNotNull([tmp_3, tmp$ret$3]);
        addAll(destination, list);
      }
       while (!(element_0 === last));
    accumulator = destination;
  }
  return accumulator;
}
function Companion_21() {
  Companion_instance_21 = this;
  this.xr_1 = 13;
  this.yr_1 = listOf_0([0.0, 0.04, 0.09, 0.16, 0.25, 0.36, 0.5, 0.7, 1.2]);
  this.zr_1 = 0.4;
  this.as_1 = 2.2;
}
var Companion_instance_21;
function Companion_getInstance_21() {
  if (Companion_instance_21 == null)
    new Companion_21();
  return Companion_instance_21;
}
function sam$kotlin_Comparator$0_1(function_0) {
  this.bs_1 = function_0;
}
protoOf(sam$kotlin_Comparator$0_1).i8 = function (a, b) {
  return this.bs_1(a, b);
};
protoOf(sam$kotlin_Comparator$0_1).compare = function (a, b) {
  return this.i8(a, b);
};
protoOf(sam$kotlin_Comparator$0_1).r1 = function () {
  return this.bs_1;
};
protoOf(sam$kotlin_Comparator$0_1).equals = function (other) {
  var tmp;
  if (!(other == null) ? isInterface(other, Comparator) : false) {
    var tmp_0;
    if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
      tmp_0 = equals(this.r1(), other.r1());
    } else {
      tmp_0 = false;
    }
    tmp = tmp_0;
  } else {
    tmp = false;
  }
  return tmp;
};
protoOf(sam$kotlin_Comparator$0_1).hashCode = function () {
  return hashCode_0(this.r1());
};
function Shatter$pieces$lambda(this$0) {
  return function (a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = distance(this$0, b);
    var tmp$ret$1 = distance(this$0, a);
    return compareValues(tmp, tmp$ret$1);
  };
}
function Shatter$onScreen$lambda(it) {
  return it.x6_1;
}
function Shatter$onScreen$lambda_0(this$0) {
  return function (it) {
    return this$0.qr_1 - it.x6_1;
  };
}
function Shatter$onScreen$lambda_1(it) {
  return it.y6_1;
}
function Shatter$onScreen$lambda_2(this$0) {
  return function (it) {
    return this$0.rr_1 - it.y6_1;
  };
}
function Shatter(w, h, hitX, hitY) {
  Companion_getInstance_21();
  this.qr_1 = w;
  this.rr_1 = h;
  this.sr_1 = hitX;
  this.tr_1 = hitY;
  var tmp = this;
  var tmp0 = this.qr_1;
  // Inline function 'kotlin.math.hypot' call
  var y = this.rr_1;
  tmp.ur_1 = hypot(tmp0, y);
  this.vr_1 = listOf_0([to(0.0, 0.0), to(this.qr_1, 0.0), to(this.qr_1, this.rr_1), to(0.0, this.rr_1)]);
  var tmp_0 = this;
  // Inline function 'kotlin.let' call
  var random = Random_0(3);
  // Inline function 'kotlin.collections.List' call
  // Inline function 'kotlin.collections.MutableList' call
  var list = ArrayList_init_$Create$_0(13);
  // Inline function 'kotlin.repeat' call
  var inductionVariable = 0;
  if (inductionVariable < 13)
    do {
      var index = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var tmp$ret$1 = (index + 0.7 * random.kc()) * 2 * 3.141592653589793 / 13;
      list.g(tmp$ret$1);
    }
     while (inductionVariable < 13);
  var angles = list;
  // Inline function 'kotlin.collections.map' call
  var this_0 = Companion_getInstance_21().yr_1;
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(angles, 10));
    var _iterator__ex2g4s_0 = angles.i();
    while (_iterator__ex2g4s_0.j()) {
      var item_0 = _iterator__ex2g4s_0.k();
      var r = item * this.ur_1 * (item === last(Companion_getInstance_21().yr_1) ? 1.0 : 0.8 + 0.4 * random.mc());
      // Inline function 'kotlin.math.cos' call
      var tmp$ret$6 = Math.cos(item_0);
      var tmp_1 = this.sr_1 + r * tmp$ret$6;
      // Inline function 'kotlin.math.sin' call
      var tmp$ret$7 = Math.sin(item_0);
      var tmp$ret$8 = to(tmp_1, this.tr_1 + r * tmp$ret$7);
      destination_0.g(tmp$ret$8);
    }
    destination.g(destination_0);
  }
  var rings = destination;
  // Inline function 'kotlin.collections.flatMap' call
  var tmp0_0 = zipWithNext(rings);
  // Inline function 'kotlin.collections.flatMapTo' call
  var destination_1 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_1 = tmp0_0.i();
  while (_iterator__ex2g4s_1.j()) {
    var element = _iterator__ex2g4s_1.k();
    var inner = element.z6();
    var outer = element.a7();
    // Inline function 'kotlin.collections.map' call
    var this_1 = until(0, 13);
    // Inline function 'kotlin.collections.mapTo' call
    var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
    var inductionVariable_0 = this_1.uc_1;
    var last_0 = this_1.vc_1;
    if (inductionVariable_0 <= last_0)
      do {
        var item_1 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var i = item_1;
        var next = (i + 1 | 0) % 13 | 0;
        var tmp$ret$14 = distinct(listOf_0([inner.q(i), outer.q(i), outer.q(next), inner.q(next)]));
        destination_2.g(tmp$ret$14);
      }
       while (!(item_1 === last_0));
    var list_0 = destination_2;
    addAll(destination_1, list_0);
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_3 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_1, 10));
  var _iterator__ex2g4s_2 = destination_1.i();
  while (_iterator__ex2g4s_2.j()) {
    var item_2 = _iterator__ex2g4s_2.k();
    var tmp$ret$20 = onScreen(this, item_2);
    destination_3.g(tmp$ret$20);
  }
  // Inline function 'kotlin.collections.filter' call
  // Inline function 'kotlin.collections.filterTo' call
  var destination_4 = ArrayList_init_$Create$();
  var _iterator__ex2g4s_3 = destination_3.i();
  while (_iterator__ex2g4s_3.j()) {
    var element_0 = _iterator__ex2g4s_3.k();
    if (element_0.l() > 2) {
      destination_4.g(element_0);
    }
  }
  // Inline function 'kotlin.collections.map' call
  // Inline function 'kotlin.collections.mapTo' call
  var destination_5 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_4, 10));
  var _iterator__ex2g4s_4 = destination_4.i();
  while (_iterator__ex2g4s_4.j()) {
    var item_3 = _iterator__ex2g4s_4.k();
    var tmp$ret$26 = new Shard(item_3, random);
    destination_5.g(tmp$ret$26);
  }
  tmp_0.wr_1 = destination_5;
}
protoOf(Shatter).cs = function (age) {
  var falling = age - 0.4;
  var cracked = coerceIn_1(age / 0.4, 0.0, 1.0) * this.ur_1;
  // Inline function 'kotlin.collections.sortedByDescending' call
  var this_0 = this.wr_1;
  // Inline function 'kotlin.comparisons.compareByDescending' call
  var tmp = Shatter$pieces$lambda(this);
  var tmp$ret$0 = new sam$kotlin_Comparator$0_1(tmp);
  // Inline function 'kotlin.collections.map' call
  var this_1 = sortedWith(this_0, tmp$ret$0);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
  var _iterator__ex2g4s = this_1.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    // Inline function 'kotlin.comparisons.maxOf' call
    var b = falling - item.pr_1 - 0.45 * distance(this, item) / this.ur_1;
    var t = Math.max(0.0, b);
    var tmp_0 = item.or_1 * this.rr_1 * 0.55;
    var tmp0 = distance(this, item);
    // Inline function 'kotlin.comparisons.maxOf' call
    var b_0 = this.rr_1 * 0.05;
    var push = tmp_0 / Math.max(tmp0, b_0) * t;
    // Inline function 'kotlin.math.cos' call
    var x = item.nr_1 * t;
    var squeeze = Math.cos(x);
    var tmp$ret$5 = new Piece(item.jr_1, item.kr_1, item.lr_1, (item.kr_1 - this.sr_1) * push, (item.lr_1 - this.tr_1) * push + this.rr_1 * (1.5 * t * t - 0.15 * t), item.mr_1 * t, squeeze, 1 + 0.35 * t, t === 0.0 ? 0 : alpha(16777215, numberToInt(90 * (1 - squeeze * squeeze))), alpha(-792065, numberToInt(230 * coerceIn_1((cracked - distance(this, item)) / (this.ur_1 * 0.08), 0.0, 1.0))));
    destination.g(tmp$ret$5);
  }
  var pieces = destination;
  return falling <= 0 ? plus(listOf(new Piece(this.vr_1, 0.0, 0.0)), pieces) : pieces;
};
var Button_NEW_instance;
var Button_RESTART_instance;
var Button_MENU_instance;
var Button_NORMAL_instance;
var Button_HARD_instance;
var Button_STRICT_ORDER_instance;
var Button_FREE_CELL_instance;
var Button_CARDS_instance;
var Button_BUTTONS_instance;
var Button_FANFARE_instance;
var Button_CLOSE_instance;
var Button_RESET_STATS_instance;
var Button_entriesInitialized;
function Button_initEntries() {
  if (Button_entriesInitialized)
    return Unit_instance;
  Button_entriesInitialized = true;
  Button_NEW_instance = new Button('NEW', 0);
  Button_RESTART_instance = new Button('RESTART', 1);
  Button_MENU_instance = new Button('MENU', 2);
  Button_NORMAL_instance = new Button('NORMAL', 3, VOID, Level_NORMAL_getInstance());
  Button_HARD_instance = new Button('HARD', 4, VOID, Level_HARD_getInstance());
  Button_STRICT_ORDER_instance = new Button('STRICT_ORDER', 5);
  Button_FREE_CELL_instance = new Button('FREE_CELL', 6);
  Button_CARDS_instance = new Button('CARDS', 7, SoundGroup_CARDS_getInstance());
  Button_BUTTONS_instance = new Button('BUTTONS', 8, SoundGroup_BUTTONS_getInstance());
  Button_FANFARE_instance = new Button('FANFARE', 9, SoundGroup_FANFARE_getInstance());
  Button_CLOSE_instance = new Button('CLOSE', 10);
  Button_RESET_STATS_instance = new Button('RESET_STATS', 11);
}
function _get_shownStats__ucok3n($this) {
  return getValue($this.ds_1, $this.js_1);
}
function Button(name, ordinal, toggles, level) {
  toggles = toggles === VOID ? null : toggles;
  level = level === VOID ? null : level;
  Enum.call(this, name, ordinal);
  this.kt_1 = toggles;
  this.lt_1 = level;
}
function Held(from, count) {
  this.mt_1 = from;
  this.nt_1 = count;
}
protoOf(Held).toString = function () {
  return 'Held(from=' + this.mt_1 + ', count=' + this.nt_1 + ')';
};
protoOf(Held).hashCode = function () {
  var result = this.mt_1;
  result = imul_0(result, 31) + this.nt_1 | 0;
  return result;
};
protoOf(Held).equals = function (other) {
  if (this === other)
    return true;
  if (!(other instanceof Held))
    return false;
  if (!(this.mt_1 === other.mt_1))
    return false;
  if (!(this.nt_1 === other.nt_1))
    return false;
  return true;
};
function Wave(column, color) {
  this.ot_1 = column;
  this.pt_1 = color;
  this.qt_1 = -1.0;
}
function release($this) {
  $this.ss_1 = null;
  $this.ts_1 = false;
  $this.ys_1 = null;
}
function tap($this, held, px, py) {
  var current = $this.rs_1;
  $this.rs_1 = null;
  var target = pileAt($this, px, py);
  if (!(current == null) && !(target == null) && play_0($this, current, target))
    return Unit_instance;
  if (!equals(held, current))
    $this.rs_1 = held;
  if (!($this.rs_1 == null)) {
    play$default($this, Sound_LIFT_getInstance());
  } else if (!(current == null) && !(target == null) && !(target === current.mt_1)) {
    play$default($this, Sound_DENY_getInstance());
  }
}
function press($this, button) {
  $this.rs_1 = null;
  play$default($this, Sound_CLICK_getInstance());
  var playing = !$this.hs_1.xf_1.re();
  var losing = button.equals(Button_NEW_getInstance()) && $this.hs_1.fg() && playing || (button.equals(Button_RESTART_getInstance()) && _get_canRestart__op20jw($this) && playing) || (button.equals(Button_RESET_STATS_getInstance()) && _get_shownStats__ucok3n($this).lh() > 0);
  if (losing && !equals($this.zs_1, button)) {
    $this.zs_1 = button;
    $this.at_1 = 3.0;
    return Unit_instance;
  }
  $this.zs_1 = null;
  switch (button.i1_1) {
    case 0:
      newDeal($this);
      break;
    case 1:
      if (_get_canRestart__op20jw($this)) {
        restart($this);
      }

      break;
    case 2:
      $this.ks_1 = true;
      break;
    case 10:
      $this.rt();
      break;
    case 11:
      _get_shownStats__ucok3n($this).v2();
      $this.gs_1();
      break;
    case 3:
    case 4:
      $this.js_1 = $this.js_1.rg(ensureNotNull(button.lt_1));
      $this.gs_1();
      break;
    case 5:
      $this.js_1 = $this.js_1.rg(VOID, !$this.js_1.ce_1);
      $this.gs_1();
      break;
    case 6:
      $this.js_1 = $this.js_1.rg(VOID, VOID, !$this.js_1.de_1);
      $this.gs_1();
      break;
    case 7:
    case 8:
    case 9:
      var group = ensureNotNull(button.kt_1);
      $this.is_1 = $this.is_1.z(group) ? minus($this.is_1, group) : plus_0($this.is_1, group);
      var tmp;
      switch (group.i1_1) {
        case 0:
          tmp = Sound_PLACE_getInstance();
          break;
        case 1:
          tmp = Sound_CLICK_getInstance();
          break;
        case 2:
          tmp = Sound_STACK_getInstance();
          break;
        default:
          noWhenBranchMatchedException();
          break;
      }

      play$default($this, tmp);
      $this.gs_1();
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
}
function _get_canRestart__op20jw($this) {
  return $this.hs_1.cg() > 0 && !$this.hs_1.pe();
}
function visibleButtons($this, layout) {
  return $this.ks_1 ? plus_1(plus_2(toMap(zip(listOf_0([Button_CARDS_getInstance(), Button_BUTTONS_getInstance(), Button_FANFARE_getInstance(), Button_CLOSE_getInstance()]), layout.wj_1)), zip(listOf_0([Button_NORMAL_getInstance(), Button_HARD_getInstance(), Button_STRICT_ORDER_getInstance(), Button_FREE_CELL_getInstance()]), layout.xj_1)), to(Button_RESET_STATS_getInstance(), layout.zj_1)) : !($this.ft_1 == null) ? toMap(zip(listOf_0([Button_RESTART_getInstance(), Button_NEW_getInstance(), Button_MENU_getInstance()]), layout.yj_1)) : tableButtons($this, layout);
}
function tableButtons($this, layout) {
  return toMap(zip(listOf_0([Button_NEW_getInstance(), Button_RESTART_getInstance(), Button_MENU_getInstance()]), layout.tj_1));
}
function play($this, sound, pitch) {
  if (!$this.is_1.z(sound.ai_1))
    $this.fs_1(sound, pitch);
}
function play$default($this, sound, pitch, $super) {
  pitch = pitch === VOID ? 1.0 : pitch;
  return play($this, sound, pitch);
}
function newDeal($this) {
  if ($this.hs_1.fg()) {
    getValue($this.ds_1, $this.hs_1.wf_1).kh($this.hs_1);
  }
  $this.hs_1 = $this.es_1($this.js_1);
  $this.rs_1 = null;
  $this.dt_1.v2();
  $this.ft_1 = null;
  dealOut($this);
  $this.gs_1();
}
function restart($this) {
  $this.hs_1.gg();
  $this.dt_1.v2();
  if (!($this.ft_1 == null)) {
    dealOut($this);
  }
  $this.ft_1 = null;
  $this.gs_1();
}
function play_0($this, held, to) {
  var before = $this.hs_1.xf_1;
  if (!$this.hs_1.ze(new Move(held.mt_1, to, held.nt_1)))
    return false;
  $this.rs_1 = null;
  $this.zs_1 = null;
  $this.ht_1 = to;
  play$default($this, Sound_PLACE_getInstance());
  var wasFinished = !(held.mt_1 === 10) && before.af(held.mt_1);
  if (!(to === 10) && $this.hs_1.xf_1.af(to) && !wasFinished) {
    var top = last($this.hs_1.xf_1.ee_1.q(to)).ae_1;
    var color = _Card___get_isPicture__impl__27mo0u(top) ? Colors_instance.zi(_Card___get_suit__impl__austad(top)).x6_1 : _Card___get_suit__impl__austad(top).df_1 ? -41816 : -12717313;
    var tmp0 = $this.dt_1;
    // Inline function 'kotlin.collections.plusAssign' call
    var element = new Wave(to, color);
    tmp0.g(element);
  }
  if ($this.hs_1.pe()) {
    getValue($this.ds_1, $this.hs_1.wf_1).kh($this.hs_1);
    $this.et_1 = true;
  }
  $this.gs_1();
  return true;
}
function pileAt($this, px, py) {
  var layout = ensureNotNull($this.ls_1);
  return layout.rj_1.pk(px, py) ? 10 : layout.mk(px, py);
}
function cardsAt($this, px, py) {
  var layout = ensureNotNull($this.ls_1);
  var tmp0_elvis_lhs = pileAt($this, px, py);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return null;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var pile = tmp;
  var movable = $this.hs_1.xf_1.te(pile);
  if (movable === 0)
    return null;
  if (pile === 10)
    return new Held(pile, 1);
  var cards = $this.hs_1.xf_1.ee_1.q(pile);
  var fan = layout.nk(cards.l());
  var index = fan === 0.0 ? 0 : coerceAtMost(numberToInt((py - layout.ak_1) / fan), get_lastIndex_0(cards));
  if (py >= layout.ak_1 + fan * index + layout.qj_1)
    return null;
  // Inline function 'kotlin.takeIf' call
  var this_0 = new Held(pile, cards.l() - index | 0);
  var tmp_0;
  if (this_0.nt_1 <= movable) {
    tmp_0 = this_0;
  } else {
    tmp_0 = null;
  }
  return tmp_0;
}
function dropTarget($this, held) {
  var layout = ensureNotNull($this.ls_1);
  var card = first($this.hs_1.xf_1.ye(held.mt_1, held.nt_1)).ae_1;
  var cx = $this.ms_1[_Card___get_id__impl__xft0kt(card)];
  var cy = $this.ns_1[_Card___get_id__impl__xft0kt(card)];
  // Inline function 'kotlin.collections.filter' call
  var tmp0 = numberRangeToNumber(0, 10);
  // Inline function 'kotlin.collections.filterTo' call
  var destination = ArrayList_init_$Create$();
  var inductionVariable = tmp0.uc_1;
  var last = tmp0.vc_1;
  if (inductionVariable <= last)
    do {
      var element = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      var it = element;
      if (it === held.mt_1 || $this.hs_1.xf_1.ue(new Move(held.mt_1, it, held.nt_1))) {
        destination.g(element);
      }
    }
     while (!(element === last));
  var tmp$ret$3;
  $l$block_0: {
    // Inline function 'kotlin.collections.maxByOrNull' call
    var iterator = destination.i();
    if (!iterator.j()) {
      tmp$ret$3 = null;
      break $l$block_0;
    }
    var maxElem = iterator.k();
    if (!iterator.j()) {
      tmp$ret$3 = maxElem;
      break $l$block_0;
    }
    var it_0 = maxElem;
    var maxValue = dropTarget$covered(layout, cx, cy, it_0);
    do {
      var e = iterator.k();
      var v = dropTarget$covered(layout, cx, cy, e);
      if (compareTo(maxValue, v) < 0) {
        maxElem = e;
        maxValue = v;
      }
    }
     while (iterator.j());
    tmp$ret$3 = maxElem;
  }
  var tmp0_safe_receiver = tmp$ret$3;
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.takeIf' call
    var tmp_0;
    if (!(tmp0_safe_receiver === held.mt_1) && dropTarget$covered(layout, cx, cy, tmp0_safe_receiver) > 0.25 * layout.pj_1 * layout.qj_1) {
      tmp_0 = tmp0_safe_receiver;
    } else {
      tmp_0 = null;
    }
    tmp = tmp_0;
  }
  return tmp;
}
function lose($this) {
  var layout = ensureNotNull($this.ls_1);
  release($this);
  $this.rs_1 = null;
  $this.zs_1 = null;
  var tmp;
  if ($this.ht_1 === 10) {
    tmp = $this.hs_1.xf_1.fe_1;
  } else {
    var tmp_0 = lastOrNull($this.hs_1.xf_1.ee_1.q($this.ht_1));
    tmp = tmp_0 == null ? null : tmp_0.ae_1;
  }
  var card = tmp;
  var tmp_1;
  var tmp_2 = card;
  if ((tmp_2 == null ? null : new Card(tmp_2)) == null) {
    tmp_1 = null;
  } else {
    var tmp_3 = card;
    // Inline function 'kotlin.let' call
    var it = (tmp_3 == null ? null : new Card(tmp_3)).ae_1;
    tmp_1 = $this.ms_1[_Card___get_id__impl__xft0kt(it)] + layout.pj_1 / 2;
  }
  var tmp1_elvis_lhs = tmp_1;
  var hitX = tmp1_elvis_lhs == null ? layout.kk() : tmp1_elvis_lhs;
  var tmp_4;
  var tmp_5 = card;
  if ((tmp_5 == null ? null : new Card(tmp_5)) == null) {
    tmp_4 = null;
  } else {
    var tmp_6 = card;
    // Inline function 'kotlin.let' call
    var it_0 = (tmp_6 == null ? null : new Card(tmp_6)).ae_1;
    tmp_4 = $this.ns_1[_Card___get_id__impl__xft0kt(it_0)] + layout.qj_1 / 2;
  }
  var tmp3_elvis_lhs = tmp_4;
  var hitY = tmp3_elvis_lhs == null ? layout.nj_1.hj_1 / 2 : tmp3_elvis_lhs;
  $this.gt_1 = new Shatter(layout.nj_1.gj_1, layout.nj_1.hj_1, hitX, hitY);
  $this.ft_1 = 0.0;
}
function _get_clockRuns__3srlut($this) {
  var tmp;
  if (!$this.ks_1 && !$this.hs_1.pe() && !$this.hs_1.xf_1.re()) {
    var tmp0 = $this.os_1;
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.all' call
      var inductionVariable = 0;
      var last = tmp0.length;
      while (inductionVariable < last) {
        var element = tmp0[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        if (!(element === 0.0)) {
          tmp$ret$1 = false;
          break $l$block;
        }
      }
      tmp$ret$1 = true;
    }
    tmp = tmp$ret$1;
  } else {
    tmp = false;
  }
  return tmp;
}
function isResting($this, card) {
  if ($this.os_1[_Card___get_id__impl__xft0kt(card)] > 0 || draggedCards($this).z(new Card(card)))
    return false;
  // Inline function 'exa.solitaire.ui.Table.forEachPlace' call
  var layout = ensureNotNull($this.ls_1);
  var board = $this.hs_1.xf_1;
  var tmp0_safe_receiver = board.fe_1;
  var tmp = tmp0_safe_receiver;
  if ((tmp == null ? null : new Card(tmp)) == null)
    null;
  else {
    var tmp_0 = tmp0_safe_receiver;
    // Inline function 'kotlin.let' call
    var tmp0 = (tmp_0 == null ? null : new Card(tmp_0)).ae_1;
    var tmp2 = layout.rj_1.ek_1;
    var py = layout.rj_1.fk_1;
    if (tmp0 === card)
      return isAt($this, card, tmp2, py);
  }
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index = 0;
  var _iterator__ex2g4s = board.ee_1.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var i = checkIndexOverflow(_unary__edvuaz);
    var fan = board.se(i) ? 0.0 : layout.nk(item.l());
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index_0 = 0;
    var _iterator__ex2g4s_0 = item.i();
    while (_iterator__ex2g4s_0.j()) {
      var item_0 = _iterator__ex2g4s_0.k();
      var _unary__edvuaz_0 = index_0;
      index_0 = _unary__edvuaz_0 + 1 | 0;
      var tmp0_0 = checkIndexOverflow(_unary__edvuaz_0);
      var tmp0_1 = item_0.ae_1;
      var tmp2_0 = layout.lk(i);
      var py_0 = layout.ak_1 + fan * tmp0_0;
      if (tmp0_1 === card)
        return isAt($this, card, tmp2_0, py_0);
    }
  }
  return false;
}
function isAt($this, card, px, py) {
  // Inline function 'kotlin.math.abs' call
  var x = $this.ms_1[_Card___get_id__impl__xft0kt(card)] - px;
  var tmp = Math.abs(x);
  // Inline function 'kotlin.math.abs' call
  var x_0 = $this.ns_1[_Card___get_id__impl__xft0kt(card)] - py;
  return tmp + Math.abs(x_0) < 0.01;
}
function dealOut($this) {
  $this.bt_1 = false;
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index = 0;
  var _iterator__ex2g4s = $this.hs_1.xf_1.ee_1.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var column = checkIndexOverflow(_unary__edvuaz);
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index_0 = 0;
    var _iterator__ex2g4s_0 = item.i();
    while (_iterator__ex2g4s_0.j()) {
      var item_0 = _iterator__ex2g4s_0.k();
      var _unary__edvuaz_0 = index_0;
      index_0 = _unary__edvuaz_0 + 1 | 0;
      var tmp0 = checkIndexOverflow(_unary__edvuaz_0);
      var card = item_0.ae_1;
      $this.os_1[_Card___get_id__impl__xft0kt(card)] = 0.75 + (imul_0(tmp0, 10) + column | 0) * 0.035;
      $this.ps_1[_Card___get_id__impl__xft0kt(card)] = DealTune_getInstance().hi(tmp0, column);
    }
  }
}
function progress($this, card) {
  return coerceIn_1(1 - $this.os_1[_Card___get_id__impl__xft0kt(card)] / 0.75, 0.0, 1.0);
}
function draggedCards($this) {
  var tmp0_safe_receiver = $this.ss_1;
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.takeIf' call
    var tmp_0;
    if ($this.ts_1) {
      tmp_0 = tmp0_safe_receiver;
    } else {
      tmp_0 = null;
    }
    tmp = tmp_0;
  }
  var tmp1_safe_receiver = tmp;
  var tmp_1;
  if (tmp1_safe_receiver == null) {
    tmp_1 = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp_1 = $this.hs_1.xf_1.ye(tmp1_safe_receiver.mt_1, tmp1_safe_receiver.nt_1);
  }
  // Inline function 'kotlin.collections.orEmpty' call
  var tmp0_elvis_lhs = tmp_1;
  return tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
}
function placeDragged($this, held) {
  var dragged = $this.hs_1.xf_1.ye(held.mt_1, held.nt_1);
  // Inline function 'exa.solitaire.ui.Table.forEachPlace' call
  var layout = ensureNotNull($this.ls_1);
  var board = $this.hs_1.xf_1;
  var tmp0_safe_receiver = board.fe_1;
  var tmp = tmp0_safe_receiver;
  if ((tmp == null ? null : new Card(tmp)) == null)
    null;
  else {
    var tmp_0 = tmp0_safe_receiver;
    // Inline function 'kotlin.let' call
    var tmp0 = (tmp_0 == null ? null : new Card(tmp_0)).ae_1;
    var tmp2 = layout.rj_1.ek_1;
    var tmp4 = layout.rj_1.fk_1;
    $l$block: {
      if (!dragged.z(new Card(tmp0))) {
        break $l$block;
      }
      $this.ms_1[_Card___get_id__impl__xft0kt(tmp0)] = tmp2 + $this.ws_1;
      $this.ns_1[_Card___get_id__impl__xft0kt(tmp0)] = tmp4 + $this.xs_1;
    }
  }
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index = 0;
  var _iterator__ex2g4s = board.ee_1.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var i = checkIndexOverflow(_unary__edvuaz);
    var fan = board.se(i) ? 0.0 : layout.nk(item.l());
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index_0 = 0;
    var _iterator__ex2g4s_0 = item.i();
    while (_iterator__ex2g4s_0.j()) {
      var item_0 = _iterator__ex2g4s_0.k();
      var _unary__edvuaz_0 = index_0;
      index_0 = _unary__edvuaz_0 + 1 | 0;
      var tmp0_0 = checkIndexOverflow(_unary__edvuaz_0);
      var tmp0_1 = item_0.ae_1;
      var tmp2_0 = layout.lk(i);
      var tmp4_0 = layout.ak_1 + fan * tmp0_0;
      $l$block_0: {
        if (!dragged.z(new Card(tmp0_1))) {
          break $l$block_0;
        }
        $this.ms_1[_Card___get_id__impl__xft0kt(tmp0_1)] = tmp2_0 + $this.ws_1;
        $this.ns_1[_Card___get_id__impl__xft0kt(tmp0_1)] = tmp4_0 + $this.xs_1;
      }
    }
  }
}
function drawTable($this, p, layout) {
  var board = $this.hs_1.xf_1;
  var _destruct__k2r9zo = to(layout.pj_1, layout.qj_1);
  var w = _destruct__k2r9zo.z6();
  var h = _destruct__k2r9zo.a7();
  backdrop(p, layout.nj_1.gj_1, layout.nj_1.hj_1, layout.kk(), $this.qs_1);
  var inductionVariable = 0;
  if (inductionVariable < 10)
    do {
      var i = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      slot($this, p, layout.lk(i), layout.ak_1);
    }
     while (inductionVariable < 10);
  slot($this, p, layout.rj_1.ek_1, layout.rj_1.fk_1);
  var tmp = board.fe_1;
  if ((tmp == null ? null : new Card(tmp)) == null) {
    var words = board.ge_1.de_1 ? listOf('FREE') : listOf_0(['NO', 'FREE', 'CELL']);
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s = words.i();
    while (_iterator__ex2g4s.j()) {
      var item = _iterator__ex2g4s.k();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var i_0 = checkIndexOverflow(_unary__edvuaz);
      p.qk(item, layout.rj_1.ek_1 + w / 2, layout.rj_1.fk_1 + h * (0.55 + 0.19 * (i_0 - (words.l() - 1 | 0) / 2.0)), w * 0.42, -9814112, Align_CENTER_getInstance());
    }
  }
  drawInfo($this, p, layout);
  if (!$this.ks_1) {
    drawButtons$default($this, p, layout, tableButtons($this, layout));
  }
  var _destruct__k2r9zo_0 = pushes($this, layout);
  var pushX = _destruct__k2r9zo_0.z6();
  var pushY = _destruct__k2r9zo_0.a7();
  var dragged = draggedCards($this);
  // Inline function 'kotlin.collections.mutableListOf' call
  var resting = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.mutableListOf' call
  var moving = ArrayList_init_$Create$();
  // Inline function 'exa.solitaire.ui.Table.forEachPlace' call
  var layout_0 = ensureNotNull($this.ls_1);
  var board_0 = $this.hs_1.xf_1;
  var tmp0_safe_receiver = board_0.fe_1;
  var tmp_0 = tmp0_safe_receiver;
  if ((tmp_0 == null ? null : new Card(tmp_0)) == null)
    null;
  else {
    var tmp_1 = tmp0_safe_receiver;
    // Inline function 'kotlin.let' call
    var tmp0 = (tmp_1 == null ? null : new Card(tmp_1)).ae_1;
    var tmp2 = layout_0.rj_1.ek_1;
    var py = layout_0.rj_1.fk_1;
    if (!dragged.z(new Card(tmp0))) {
      var tmp0_0 = $this.os_1[_Card___get_id__impl__xft0kt(tmp0)] === 0.0 && isAt($this, tmp0, tmp2, py) ? resting : moving;
      // Inline function 'kotlin.collections.plusAssign' call
      var element = new Card(tmp0);
      tmp0_0.g(element);
    }
  }
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index_0 = 0;
  var _iterator__ex2g4s_0 = board_0.ee_1.i();
  while (_iterator__ex2g4s_0.j()) {
    var item_0 = _iterator__ex2g4s_0.k();
    var _unary__edvuaz_0 = index_0;
    index_0 = _unary__edvuaz_0 + 1 | 0;
    var i_1 = checkIndexOverflow(_unary__edvuaz_0);
    var fan = board_0.se(i_1) ? 0.0 : layout_0.nk(item_0.l());
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index_1 = 0;
    var _iterator__ex2g4s_1 = item_0.i();
    while (_iterator__ex2g4s_1.j()) {
      var item_1 = _iterator__ex2g4s_1.k();
      var _unary__edvuaz_1 = index_1;
      index_1 = _unary__edvuaz_1 + 1 | 0;
      var tmp0_1 = checkIndexOverflow(_unary__edvuaz_1);
      var tmp0_2 = item_1.ae_1;
      var tmp2_0 = layout_0.lk(i_1);
      var py_0 = layout_0.ak_1 + fan * tmp0_1;
      if (!dragged.z(new Card(tmp0_2))) {
        var tmp0_3 = $this.os_1[_Card___get_id__impl__xft0kt(tmp0_2)] === 0.0 && isAt($this, tmp0_2, tmp2_0, py_0) ? resting : moving;
        // Inline function 'kotlin.collections.plusAssign' call
        var element_0 = new Card(tmp0_2);
        tmp0_3.g(element_0);
      }
    }
  }
  var _iterator__ex2g4s_2 = resting.i();
  while (_iterator__ex2g4s_2.j()) {
    var card_0 = _iterator__ex2g4s_2.k().ae_1;
    // Inline function 'kotlin.let' call
    var destruct = drawTable$at($this, pushX, pushY, card_0);
    var cx = destruct.z6();
    var cy = destruct.a7();
    card(p, card_0, cx, cy, w, h, $this.qs_1, visible($this, card_0));
  }
  var inductionVariable_0 = 0;
  var last_0 = board.ee_1.l() - 1 | 0;
  if (inductionVariable_0 <= last_0)
    do {
      var i_2 = inductionVariable_0;
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var cards = board.ee_1.q(i_2);
      var tmp_2;
      if (board.se(i_2)) {
        var tmp$ret$17;
        $l$block_0: {
          // Inline function 'kotlin.collections.all' call
          var tmp_3;
          if (isInterface(cards, Collection)) {
            tmp_3 = cards.r();
          } else {
            tmp_3 = false;
          }
          if (tmp_3) {
            tmp$ret$17 = true;
            break $l$block_0;
          }
          var _iterator__ex2g4s_3 = cards.i();
          while (_iterator__ex2g4s_3.j()) {
            var element_1 = _iterator__ex2g4s_3.k();
            var it = element_1.ae_1;
            if (!resting.z(new Card(it))) {
              tmp$ret$17 = false;
              break $l$block_0;
            }
          }
          tmp$ret$17 = true;
        }
        tmp_2 = tmp$ret$17;
      } else {
        tmp_2 = false;
      }
      if (tmp_2) {
        // Inline function 'kotlin.let' call
        var destruct_0 = drawTable$at($this, pushX, pushY, cards.q(0).ae_1);
        var cx_0 = destruct_0.z6();
        var cy_0 = destruct_0.a7();
        finishedSet(p, _Card___get_suit__impl__austad(cards.q(0).ae_1), cx_0, cy_0, w, h);
      }
    }
     while (inductionVariable_0 <= last_0);
  var tmp0_safe_receiver_0 = $this.ss_1;
  var tmp_4;
  if (tmp0_safe_receiver_0 == null) {
    tmp_4 = null;
  } else {
    // Inline function 'kotlin.takeIf' call
    var tmp_5;
    if ($this.ts_1) {
      tmp_5 = tmp0_safe_receiver_0;
    } else {
      tmp_5 = null;
    }
    tmp_4 = tmp_5;
  }
  var tmp1_elvis_lhs = tmp_4;
  var tmp2_safe_receiver = tmp1_elvis_lhs == null ? $this.rs_1 : tmp1_elvis_lhs;
  if (tmp2_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    drawTargets($this, p, layout, tmp2_safe_receiver);
  }
  var tmp3_safe_receiver = $this.rs_1;
  if (tmp3_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    var cards_0 = board.ye(tmp3_safe_receiver.mt_1, tmp3_safe_receiver.nt_1);
    var top = $this.ns_1[_Card___get_id__impl__xft0kt(first(cards_0).ae_1)];
    neon(p, $this.ms_1[_Card___get_id__impl__xft0kt(first(cards_0).ae_1)], top, w, $this.ns_1[_Card___get_id__impl__xft0kt(last(cards_0).ae_1)] + h - top, w * 0.08, 2.5 * layout.oj_1, -393365);
  }
  var _iterator__ex2g4s_4 = moving.i();
  while (_iterator__ex2g4s_4.j()) {
    var card_1 = _iterator__ex2g4s_4.k().ae_1;
    drawMoving($this, p, layout, card_1);
  }
  var _iterator__ex2g4s_5 = $this.dt_1.i();
  while (_iterator__ex2g4s_5.j()) {
    var wave = _iterator__ex2g4s_5.k();
    drawWave($this, p, layout, wave);
  }
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!dragged.r()) {
    var top_0 = _Card___get_id__impl__xft0kt(first(dragged).ae_1);
    var length = $this.ns_1[_Card___get_id__impl__xft0kt(last(dragged).ae_1)] + h - $this.ns_1[top_0];
    p.aj($this.ms_1[top_0] + 3 * layout.oj_1, $this.ns_1[top_0] + 5 * layout.oj_1, w, length, w * 0.08, -2147483648);
    var _iterator__ex2g4s_6 = dragged.i();
    while (_iterator__ex2g4s_6.j()) {
      var card_2 = _iterator__ex2g4s_6.k().ae_1;
      card(p, card_2, $this.ms_1[_Card___get_id__impl__xft0kt(card_2)], $this.ns_1[_Card___get_id__impl__xft0kt(card_2)], w, h, $this.qs_1, visible($this, card_2));
    }
  }
  if (!$this.ks_1 && $this.hs_1.pe() && $this.bt_1) {
    drawWin($this, p, layout);
  }
}
function visible($this, card) {
  var layout = ensureNotNull($this.ls_1);
  var _iterator__ex2g4s = $this.hs_1.xf_1.ee_1.i();
  $l$loop_0: while (_iterator__ex2g4s.j()) {
    var cards = _iterator__ex2g4s.k();
    var i = cards.a1(new Card(card));
    if (i < 0)
      continue $l$loop_0;
    var tmp = getOrNull_0(cards, i + 1 | 0);
    var tmp0_elvis_lhs = tmp == null ? null : tmp.ae_1;
    var tmp_0;
    var tmp_1 = tmp0_elvis_lhs;
    if ((tmp_1 == null ? null : new Card(tmp_1)) == null) {
      break $l$loop_0;
    } else {
      tmp_0 = tmp0_elvis_lhs;
    }
    var next = tmp_0;
    var gap = $this.ns_1[_Card___get_id__impl__xft0kt(next)] - $this.ns_1[_Card___get_id__impl__xft0kt(card)];
    if ($this.ms_1[_Card___get_id__impl__xft0kt(next)] === $this.ms_1[_Card___get_id__impl__xft0kt(card)] && gap > 0) {
      var tmp0 = layout.qj_1;
      // Inline function 'kotlin.comparisons.minOf' call
      var b = gap + layout.pj_1 * 0.1;
      return Math.min(tmp0, b);
    }
  }
  return layout.qj_1;
}
function drawMoving($this, p, layout, card_0) {
  var _destruct__k2r9zo = to($this.ms_1[_Card___get_id__impl__xft0kt(card_0)], $this.ns_1[_Card___get_id__impl__xft0kt(card_0)]);
  var cx = _destruct__k2r9zo.z6();
  var cy = _destruct__k2r9zo.a7();
  var t = progress($this, card_0);
  if (t === 0.0)
    return Unit_instance;
  if (t === 1.0)
    return card(p, card_0, cx, cy, layout.pj_1, layout.qj_1, $this.qs_1, visible($this, card_0));
  // Inline function 'kotlin.let' call
  var it = coerceIn_1((t - 0.2) / 0.65, 0.0, 1.0);
  var turn = it * it * (3 - 2 * it);
  // Inline function 'kotlin.math.cos' call
  var x = 3.141592653589793 * turn;
  var facing = Math.cos(x);
  var lean = cx < layout.kk() ? -1 : 1;
  var degrees = 50 * (1 - t) * (1 - t) * lean;
  var tmp = cx + layout.pj_1 / 2;
  var tmp_0 = cy + layout.qj_1 / 2;
  // Inline function 'kotlin.math.abs' call
  // Inline function 'kotlin.comparisons.maxOf' call
  var b = Math.abs(facing);
  var tmp_1 = Math.max(0.02, b);
  p.fj(tmp, tmp_0, degrees, tmp_1, Table$drawMoving$lambda(facing, p, cx, cy, layout, card_0, $this));
}
function waveCenter($this, layout, wave) {
  var size = $this.hs_1.xf_1.ee_1.q(wave.ot_1).l();
  var height = layout.qj_1 + ($this.hs_1.xf_1.se(wave.ot_1) ? 0.0 : layout.nk(size) * (size - 1 | 0));
  return to(layout.lk(wave.ot_1) + layout.pj_1 / 2, layout.ak_1 + height / 2);
}
function reach($this, layout, wave) {
  var left = 1 - coerceAtLeast(wave.qt_1, 0.0) / 0.7;
  return layout.qj_1 * 1.7 * (1 - left * left * left);
}
function drawWave($this, p, layout, wave) {
  if (wave.qt_1 < 0)
    return Unit_instance;
  var _destruct__k2r9zo = waveCenter($this, layout, wave);
  var cx = _destruct__k2r9zo.z6();
  var cy = _destruct__k2r9zo.a7();
  var left = 1 - wave.qt_1 / 0.7;
  var _iterator__ex2g4s = listOf_0([to(1.0, 1.0), to(0.82, 0.5), to(0.64, 0.25)]).i();
  while (_iterator__ex2g4s.j()) {
    var _destruct__k2r9zo_0 = _iterator__ex2g4s.k();
    var scale = _destruct__k2r9zo_0.z6();
    var strength = _destruct__k2r9zo_0.a7();
    var r = reach($this, layout, wave) * scale;
    var alpha_0 = numberToInt(255 * left * strength);
    p.dj(cx - r, cy - r, 2 * r, 2 * r, r, layout.oj_1 * (2 + 14 * left), alpha(wave.pt_1, alpha_0 / 3 | 0));
    p.dj(cx - r, cy - r, 2 * r, 2 * r, r, layout.oj_1 * (1 + 3 * left), alpha(wave.pt_1, alpha_0));
  }
}
function pushes($this, layout) {
  var pushX = new Float32Array(40);
  var pushY = new Float32Array(40);
  var _iterator__ex2g4s = $this.dt_1.i();
  $l$loop: while (_iterator__ex2g4s.j()) {
    var wave = _iterator__ex2g4s.k();
    if (wave.qt_1 < 0)
      continue $l$loop;
    var _destruct__k2r9zo = waveCenter($this, layout, wave);
    var cx = _destruct__k2r9zo.z6();
    var cy = _destruct__k2r9zo.a7();
    var front = reach($this, layout, wave);
    var force = 7 * layout.oj_1 * (1 - wave.qt_1 / 0.7);
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s_0 = $this.hs_1.xf_1.ee_1.i();
    while (_iterator__ex2g4s_0.j()) {
      var item = _iterator__ex2g4s_0.k();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      if (!(checkIndexOverflow(_unary__edvuaz) === wave.ot_1)) {
        var _iterator__ex2g4s_1 = item.i();
        $l$loop_0: while (_iterator__ex2g4s_1.j()) {
          var card = _iterator__ex2g4s_1.k().ae_1;
          var dx = $this.ms_1[_Card___get_id__impl__xft0kt(card)] + layout.pj_1 / 2 - cx;
          var dy = $this.ns_1[_Card___get_id__impl__xft0kt(card)] + layout.qj_1 / 2 - cy;
          // Inline function 'kotlin.math.hypot' call
          var distance = hypot(dx, dy);
          // Inline function 'kotlin.math.abs' call
          var x = distance - front;
          var near = 1 - Math.abs(x) / layout.pj_1;
          if (near <= 0 || distance === 0.0)
            continue $l$loop_0;
          var _index_0__fvwizt = _Card___get_id__impl__xft0kt(card);
          pushX[_index_0__fvwizt] = pushX[_index_0__fvwizt] + dx / distance * near * force;
          var _index_0__fvwizt_0 = _Card___get_id__impl__xft0kt(card);
          pushY[_index_0__fvwizt_0] = pushY[_index_0__fvwizt_0] + dy / distance * near * force;
        }
      }
    }
  }
  return to(pushX, pushY);
}
function slot($this, p, sx, sy) {
  var layout = ensureNotNull($this.ls_1);
  p.aj(sx, sy, layout.pj_1, layout.qj_1, layout.pj_1 * 0.08, alpha(-16055264, 144));
  p.dj(sx, sy, layout.pj_1, layout.qj_1, layout.pj_1 * 0.08, layout.oj_1, -9814112);
}
function drawTargets($this, p, layout, held) {
  var inductionVariable = 0;
  if (inductionVariable <= 10)
    $l$loop: do {
      var pile = inductionVariable;
      inductionVariable = inductionVariable + 1 | 0;
      if (!$this.hs_1.xf_1.ue(new Move(held.mt_1, pile, held.nt_1)))
        continue $l$loop;
      var tx = pile === 10 ? layout.rj_1.ek_1 : layout.lk(pile);
      var tmp;
      if (pile === 10) {
        tmp = layout.rj_1.fk_1;
      } else {
        var size = $this.hs_1.xf_1.ee_1.q(pile).l();
        var tmp_0 = layout.nk(size);
        // Inline function 'kotlin.comparisons.maxOf' call
        var b = size - 1 | 0;
        var tmp$ret$0 = Math.max(0, b);
        tmp = layout.ak_1 + tmp_0 * tmp$ret$0;
      }
      var ty = tmp;
      neon(p, tx, ty, layout.pj_1, layout.qj_1, layout.pj_1 * 0.08, 1.5 * layout.oj_1, -393365);
    }
     while (inductionVariable <= 10);
}
function drawInfo($this, p, layout) {
  var area = layout.sj_1;
  var size = 20 * layout.oj_1;
  var left = area.ek_1 + 2 * layout.oj_1;
  var name = ($this.hs_1.wf_1.be_1.equals(Level_NORMAL_getInstance()) ? 'DEAL' : $this.hs_1.wf_1.be_1.h1_1) + ' ' + $this.hs_1.vf_1;
  var tmp = area.fk_1 + size * 0.7;
  // Inline function 'kotlin.comparisons.minOf' call
  var b = (area.gk_1 - 4 * layout.oj_1) / (0.4 * name.length);
  var tmp$ret$0 = Math.min(size, b);
  crtText(p, name, left, tmp, tmp$ret$0, -792065);
  p.ej('TIME ' + clock($this, $this.hs_1.zf_1), left, area.fk_1 + size * 1.5, size * 0.9, -12717313);
  var target = $this.hs_1.dg();
  var within = target == null || $this.hs_1.cg() <= target;
  p.ej('MOVES ' + $this.hs_1.cg(), left, area.fk_1 + size * 2.3, size * 0.9, within ? -12717313 : -5665834);
  if (!(target == null)) {
    p.ej('TARGET ' + target, left, area.fk_1 + size * 3.1, size * 0.9, -5665834);
  }
  if ($this.hs_1.wf_1.ce_1) {
    p.ej('STRICT ORDER', left, area.fk_1 + size * 3.9, size * 0.9, -5665834);
  }
}
function drawButtons($this, p, layout, buttons, labels) {
  // Inline function 'kotlin.collections.iterator' call
  var _iterator__ex2g4s = buttons.g1().i();
  while (_iterator__ex2g4s.j()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.k();
    // Inline function 'kotlin.collections.component1' call
    var button = _destruct__k2r9zo.c1();
    // Inline function 'kotlin.collections.component2' call
    var r = _destruct__k2r9zo.d1();
    var asking = equals($this.zs_1, button);
    var group = button.kt_1;
    var lit = button.equals(Button_RESTART_getInstance()) ? _get_canRestart__op20jw($this) : button.equals(Button_RESET_STATS_getInstance()) ? _get_shownStats__ucok3n($this).lh() > 0 : !(button.lt_1 == null) ? equals(button.lt_1, $this.js_1.be_1) : button.equals(Button_STRICT_ORDER_getInstance()) ? $this.js_1.ce_1 : button.equals(Button_FREE_CELL_getInstance()) ? $this.js_1.de_1 : !(group == null) ? !$this.is_1.z(group) : true;
    var switch_0 = !(group == null) || button.equals(Button_STRICT_ORDER_getInstance()) || button.equals(Button_FREE_CELL_getInstance());
    var tmp;
    if (asking) {
      tmp = 'SURE?';
    } else if (switch_0) {
      tmp = button.h1_1 + ' ' + (lit ? 'ON' : 'OFF');
    } else {
      var tmp0_elvis_lhs = labels.f1(button);
      tmp = tmp0_elvis_lhs == null ? button.h1_1 : tmp0_elvis_lhs;
    }
    var label = replace(tmp, _Char___init__impl__6a9atx(95), _Char___init__impl__6a9atx(32));
    var radius = 6 * layout.oj_1;
    p.aj(r.ek_1, r.fk_1, r.gk_1, r.hk_1, radius, equals($this.ys_1, button) ? -9814112 : -15267277);
    var color = asking ? -393365 : lit ? -12717313 : -9814112;
    if (lit) {
      neon(p, r.ek_1, r.fk_1, r.gk_1, r.hk_1, radius, layout.oj_1, color);
    } else {
      p.dj(r.ek_1, r.fk_1, r.gk_1, r.hk_1, radius, layout.oj_1, color);
    }
    var tmp0 = 24 * layout.oj_1;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = (r.gk_1 - 10 * layout.oj_1) / (0.4 * label.length);
    var size = Math.min(tmp0, b);
    var ink = (switch_0 || !(button.lt_1 == null)) && !lit ? -5665834 : color;
    p.qk(label, r.ek_1 + r.gk_1 / 2, r.fk_1 + r.hk_1 / 2 + size * 0.28, size, ink, Align_CENTER_getInstance());
  }
}
function drawButtons$default($this, p, layout, buttons, labels, $super) {
  labels = labels === VOID ? emptyMap() : labels;
  return drawButtons($this, p, layout, buttons, labels);
}
function drawWin($this, p, layout) {
  var dp = layout.oj_1;
  var w = 280 * dp;
  var tmp;
  // Inline function 'kotlin.let' call
  var it = $this.hs_1.zf_1;
  if (!(it == null) && it == getValue($this.ds_1, $this.hs_1.wf_1).ph()) {
    tmp = getValue($this.ds_1, $this.hs_1.wf_1).mh() > 1;
  } else {
    tmp = false;
  }
  var best = tmp;
  // Inline function 'kotlin.takeIf' call
  var this_0 = 'BEST TIME YET!';
  var tmp_0;
  if (best) {
    tmp_0 = this_0;
  } else {
    tmp_0 = null;
  }
  var tmp$ret$3 = tmp_0;
  var notes = joinToString_0(listOfNotNull([tmp$ret$3, restarts($this)]), ', ');
  var tmp_1;
  // Inline function 'kotlin.text.isEmpty' call
  if (charSequenceLength(notes) === 0) {
    tmp_1 = 188;
  } else {
    tmp_1 = 210;
  }
  var h = tmp_1 * dp;
  var left = layout.kk() - w / 2;
  var top = (layout.ak_1 + layout.bk_1 - h) / 2;
  var middle = left + w / 2;
  p.aj(left, top, w, h, 8 * dp, -15267277);
  neon(p, left, top, w, h, 8 * dp, 2 * dp, -41816);
  crtText(p, 'SOLVED', middle, top + 52 * dp, 64 * dp, -792065, Align_CENTER_getInstance());
  p.qk('TIME ' + clock($this, $this.hs_1.zf_1), middle, top + 90 * dp, 40 * dp, -12717313, Align_CENTER_getInstance());
  var tmp0_safe_receiver = $this.hs_1.dg();
  var tmp_2;
  if (tmp0_safe_receiver == null) {
    tmp_2 = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp_2 = $this.hs_1.cg() < tmp0_safe_receiver ? ', TARGET ' + tmp0_safe_receiver + ' BEATEN!' : $this.hs_1.cg() === tmp0_safe_receiver ? ', TARGET MET!' : ', TARGET ' + tmp0_safe_receiver;
  }
  // Inline function 'kotlin.text.orEmpty' call
  var tmp0_elvis_lhs = tmp_2;
  var target = tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs;
  p.qk('' + $this.hs_1.cg() + ' MOVES' + target, middle, top + 117 * dp, 20 * dp, $this.hs_1.eg() ? -393365 : -792065, Align_CENTER_getInstance());
  p.qk(notes, middle, top + 139 * dp, 20 * dp, best ? -393365 : -792065, Align_CENTER_getInstance());
  p.qk(name($this, $this.hs_1.wf_1), middle, top + h - 49 * dp, 20 * dp, -5665834, Align_CENTER_getInstance());
  p.qk('TAP FOR A NEW DEAL', middle, top + h - 19 * dp, 20 * dp, -12717313, Align_CENTER_getInstance());
}
function restarts($this) {
  switch ($this.hs_1.ag_1) {
    case 0:
      return null;
    case 1:
      return '1 RESTART';
    default:
      return '' + $this.hs_1.ag_1 + ' RESTARTS';
  }
}
function name($this, rules) {
  // Inline function 'kotlin.takeIf' call
  var this_0 = 'STRICT ORDER';
  var tmp;
  if (rules.ce_1) {
    tmp = this_0;
  } else {
    tmp = null;
  }
  var tmp_0 = tmp;
  // Inline function 'kotlin.takeIf' call
  var this_1 = 'NO FREE CELL';
  var tmp_1;
  if (!rules.de_1) {
    tmp_1 = this_1;
  } else {
    tmp_1 = null;
  }
  var tmp$ret$3 = tmp_1;
  return joinToString_0(listOfNotNull([rules.be_1.h1_1, tmp_0, tmp$ret$3]), ', ');
}
function drawLost($this, p, layout) {
  var dp = layout.oj_1;
  var middle = layout.jk();
  var top = layout.ak_1;
  var height = layout.bk_1 - top;
  backdrop(p, layout.nj_1.gj_1, layout.nj_1.hj_1, middle, $this.qs_1);
  p.cj(0.0, 0.0, layout.nj_1.gj_1, layout.nj_1.hj_1, 0.0, -804978672, -1875902440);
  var jolt = $this.qs_1 % 2 < 0.1 ? 7 * dp : rangeUntil(0.16, 0.22).zc($this.qs_1 % 2) ? -4 * dp : 0.0;
  crtText(p, 'GAME OVER', middle + jolt, top + height * 0.4, 112 * dp, -792065, Align_CENTER_getInstance());
  p.qk($this.hs_1.xf_1.oe() ? 'ONLY SWAPS LEFT' : 'NO MOVES LEFT', middle, top + height * 0.49, 30 * dp, -41816, Align_CENTER_getInstance());
  var facts = listOfNotNull(['TIME ' + clock($this, $this.hs_1.zf_1), $this.hs_1.cg() === 1 ? '1 MOVE' : '' + $this.hs_1.cg() + ' MOVES', restarts($this)]);
  p.qk(joinToString_0(facts, ', '), middle, top + height * 0.59, 24 * dp, -12717313, Align_CENTER_getInstance());
  p.qk(name($this, $this.hs_1.wf_1), middle, top + height * 0.66, 20 * dp, -5665834, Align_CENTER_getInstance());
  if (!$this.ks_1) {
    drawButtons($this, p, layout, visibleButtons($this, layout), mapOf_0([to(Button_RESTART_getInstance(), 'TRY AGAIN'), to(Button_NEW_getInstance(), 'NEW DEAL')]));
  }
}
function drawMenu($this, p, layout) {
  var dp = layout.oj_1;
  var m = layout.uj_1;
  p.aj(0.0, 0.0, layout.nj_1.gj_1, layout.nj_1.hj_1, 0.0, -1342177280);
  p.aj(m.ek_1, m.fk_1, m.gk_1, m.hk_1, 8 * dp, -15267277);
  neon(p, m.ek_1, m.fk_1, m.gk_1, m.hk_1, 8 * dp, 2 * dp, -41816);
  crtText(p, 'STATS', m.ek_1 + 16 * dp, m.fk_1 + 34 * dp, 44 * dp, -792065);
  var stats = _get_shownStats__ucok3n($this);
  var tmp = to('GAMES', '' + stats.lh());
  var tmp_0 = to('WINS', '' + stats.mh());
  var tmp_1 = to('WIN RATE', drawMenu$percent(stats.nh()));
  var tmp_2 = to('GAMES RESET', drawMenu$percent(stats.oh()));
  var tmp_3 = to('BEST TIME', clock($this, stats.ph()));
  var tmp_4 = to('AVERAGE TIME', clock($this, stats.qh()));
  var tmp_5 = to('AVG LAST 5', clock($this, stats.rh()));
  var tmp_6 = to('TIME PLAYED', clock($this, stats.sh()));
  var tmp0_safe_receiver = stats.th();
  var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.toString();
  var values = listOf_0([tmp, tmp_0, tmp_1, tmp_2, tmp_3, tmp_4, tmp_5, tmp_6, to('FEWEST MOVES', tmp1_elvis_lhs == null ? '--' : tmp1_elvis_lhs), to('TARGET MET', drawMenu$percent(stats.uh())), to('WIN STREAK', '' + stats.vh()), to('BEST STREAK', '' + stats.wh())]);
  var _iterator__ex2g4s = zip(layout.vj_1, values).i();
  while (_iterator__ex2g4s.j()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.k();
    var tile = _destruct__k2r9zo.z6();
    var entry = _destruct__k2r9zo.a7();
    p.aj(tile.ek_1, tile.fk_1, tile.gk_1, tile.hk_1, 5 * dp, -16055264);
    p.dj(tile.ek_1, tile.fk_1, tile.gk_1, tile.hk_1, 5 * dp, dp, -9814112);
    p.qk(entry.x6_1, tile.ek_1 + tile.gk_1 / 2, tile.fk_1 + 18 * dp, 18 * dp, -5665834, Align_CENTER_getInstance());
    p.qk(entry.y6_1, tile.ek_1 + tile.gk_1 / 2, tile.fk_1 + tile.hk_1 - 11 * dp, 36 * dp, -12717313, Align_CENTER_getInstance());
  }
  var toggles = first(layout.wj_1);
  p.ej('SOUND EFFECTS', toggles.ek_1 + 2 * dp, toggles.fk_1 - 8 * dp, 18 * dp, -5665834);
  if (!$this.js_1.equals($this.hs_1.wf_1)) {
    var end = last(layout.wj_1).ok() - 2 * dp;
    p.qk('NEXT DEAL: ' + name($this, $this.js_1), end, toggles.fk_1 - 8 * dp, 18 * dp, -393365, Align_RIGHT_getInstance());
  }
  drawButtons$default($this, p, layout, visibleButtons($this, layout));
}
function clock($this, seconds) {
  var tmp1_elvis_lhs = seconds == null ? null : numberToInt(seconds);
  var tmp;
  if (tmp1_elvis_lhs == null) {
    return '--:--';
  } else {
    tmp = tmp1_elvis_lhs;
  }
  var s = tmp;
  return s < 3600 ? '' + (s / 60 | 0) + ':' + clock$two(s % 60 | 0) : '' + (s / 3600 | 0) + ':' + clock$two((s / 60 | 0) % 60 | 0) + ':' + clock$two(s % 60 | 0);
}
function Companion_22() {
  this.st_1 = 0.75;
  this.tt_1 = 0.7;
  this.ut_1 = 0.5;
  this.vt_1 = 2.7;
  this.wt_1 = 4.0;
  this.xt_1 = 0.025;
}
var Companion_instance_22;
function Companion_getInstance_22() {
  return Companion_instance_22;
}
function dropTarget$covered(layout, cx, cy, pile) {
  var area = pile === 10 ? layout.rj_1 : new Rect(layout.lk(pile), layout.ak_1, layout.pj_1, layout.bk_1 - layout.ak_1);
  var tmp0 = cx + layout.pj_1;
  // Inline function 'kotlin.comparisons.minOf' call
  var b = area.ok();
  var tmp = Math.min(tmp0, b);
  // Inline function 'kotlin.comparisons.maxOf' call
  var b_0 = area.ek_1;
  var w = tmp - Math.max(cx, b_0);
  var tmp0_0 = cy + layout.qj_1;
  // Inline function 'kotlin.comparisons.minOf' call
  var b_1 = area.ik();
  var tmp_0 = Math.min(tmp0_0, b_1);
  // Inline function 'kotlin.comparisons.maxOf' call
  var b_2 = area.fk_1;
  var h = tmp_0 - Math.max(cy, b_2);
  // Inline function 'kotlin.comparisons.maxOf' call
  var tmp_1 = Math.max(0.0, w);
  // Inline function 'kotlin.comparisons.maxOf' call
  return tmp_1 * Math.max(0.0, h);
}
function drawTable$at(this$0, pushX, pushY, card) {
  return to(this$0.ms_1[_Card___get_id__impl__xft0kt(card)] + pushX[_Card___get_id__impl__xft0kt(card)], this$0.ns_1[_Card___get_id__impl__xft0kt(card)] + pushY[_Card___get_id__impl__xft0kt(card)]);
}
function drawMenu$percent(share) {
  var tmp;
  if (share == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp = '' + roundToInt(share * 100) + '%';
  }
  var tmp1_elvis_lhs = tmp;
  return tmp1_elvis_lhs == null ? '--' : tmp1_elvis_lhs;
}
function clock$two(n) {
  return padStart(n.toString(), 2, _Char___init__impl__6a9atx(48));
}
function Table$_init_$lambda_1vqhx9(it) {
  return new Game(Deal_instance.qf(Default_getInstance().ic(1000000), it), it);
}
function Table$_init_$lambda_1vqhx9_0(_unused_var__etf5q3, _unused_var__etf5q3_0) {
  return Unit_instance;
}
function Table$_init_$lambda_1vqhx9_1() {
  return Unit_instance;
}
function Table$tick$lambda(it) {
  return it.qt_1 > 0.7;
}
function Table$draw$lambda(this$0, $p, $layout) {
  return function () {
    drawTable(this$0, $p, $layout);
    glass($p, $layout.nj_1.gj_1, $layout.nj_1.hj_1, $layout.oj_1);
    return Unit_instance;
  };
}
function Table$drawMoving$lambda($facing, $p, $cx, $cy, $layout, $card, this$0) {
  return function () {
    var tmp;
    if ($facing > 0) {
      cardBack($p, $cx, $cy, $layout.pj_1, $layout.qj_1);
      tmp = Unit_instance;
    } else {
      card($p, $card, $cx, $cy, $layout.pj_1, $layout.qj_1, this$0.qs_1);
      tmp = Unit_instance;
    }
    return Unit_instance;
  };
}
function Button_NEW_getInstance() {
  Button_initEntries();
  return Button_NEW_instance;
}
function Button_RESTART_getInstance() {
  Button_initEntries();
  return Button_RESTART_instance;
}
function Button_MENU_getInstance() {
  Button_initEntries();
  return Button_MENU_instance;
}
function Button_NORMAL_getInstance() {
  Button_initEntries();
  return Button_NORMAL_instance;
}
function Button_HARD_getInstance() {
  Button_initEntries();
  return Button_HARD_instance;
}
function Button_STRICT_ORDER_getInstance() {
  Button_initEntries();
  return Button_STRICT_ORDER_instance;
}
function Button_FREE_CELL_getInstance() {
  Button_initEntries();
  return Button_FREE_CELL_instance;
}
function Button_CARDS_getInstance() {
  Button_initEntries();
  return Button_CARDS_instance;
}
function Button_BUTTONS_getInstance() {
  Button_initEntries();
  return Button_BUTTONS_instance;
}
function Button_FANFARE_getInstance() {
  Button_initEntries();
  return Button_FANFARE_instance;
}
function Button_CLOSE_getInstance() {
  Button_initEntries();
  return Button_CLOSE_instance;
}
function Button_RESET_STATS_getInstance() {
  Button_initEntries();
  return Button_RESET_STATS_instance;
}
function Table(game, stats, rules, muted, newGame, onSound, onChange) {
  var tmp;
  if (stats === VOID) {
    // Inline function 'kotlin.collections.associateWith' call
    var this_0 = Companion_getInstance_16().sf_1;
    var result = LinkedHashMap_init_$Create$_0(coerceAtLeast_0(mapCapacity(collectionSizeOrDefault(this_0, 10)), 16));
    // Inline function 'kotlin.collections.associateWithTo' call
    var _iterator__ex2g4s = this_0.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      var tmp$ret$0 = new Stats();
      result.d3(element, tmp$ret$0);
    }
    tmp = result;
  } else {
    tmp = stats;
  }
  stats = tmp;
  rules = rules === VOID ? game.wf_1 : rules;
  muted = muted === VOID ? emptySet() : muted;
  var tmp_0;
  if (newGame === VOID) {
    tmp_0 = Table$_init_$lambda_1vqhx9;
  } else {
    tmp_0 = newGame;
  }
  newGame = tmp_0;
  var tmp_1;
  if (onSound === VOID) {
    tmp_1 = Table$_init_$lambda_1vqhx9_0;
  } else {
    tmp_1 = onSound;
  }
  onSound = tmp_1;
  var tmp_2;
  if (onChange === VOID) {
    tmp_2 = Table$_init_$lambda_1vqhx9_1;
  } else {
    tmp_2 = onChange;
  }
  onChange = tmp_2;
  this.ds_1 = stats;
  this.es_1 = newGame;
  this.fs_1 = onSound;
  this.gs_1 = onChange;
  this.hs_1 = game;
  this.is_1 = muted;
  this.js_1 = rules;
  this.ks_1 = false;
  this.ls_1 = null;
  this.ms_1 = new Float32Array(40);
  this.ns_1 = new Float32Array(40);
  this.os_1 = new Float32Array(40);
  this.ps_1 = new Float32Array(40);
  this.qs_1 = 0.0;
  this.rs_1 = null;
  this.ss_1 = null;
  this.ts_1 = false;
  this.us_1 = 0.0;
  this.vs_1 = 0.0;
  this.ws_1 = 0.0;
  this.xs_1 = 0.0;
  this.ys_1 = null;
  this.zs_1 = null;
  this.at_1 = 0.0;
  this.bt_1 = false;
  this.ct_1 = false;
  var tmp_3 = this;
  // Inline function 'kotlin.collections.mutableListOf' call
  tmp_3.dt_1 = ArrayList_init_$Create$();
  this.et_1 = false;
  this.ft_1 = game.xf_1.re() ? 2.7 : null;
  this.gt_1 = null;
  this.ht_1 = 10;
  if (game.cg() === 0) {
    dealOut(this);
  }
}
protoOf(Table).yt = function (screen) {
  this.ls_1 = new Layout(screen);
  release(this);
  if (!(this.ft_1 == null))
    this.ft_1 = 2.7;
  // Inline function 'exa.solitaire.ui.Table.forEachPlace' call
  var layout = ensureNotNull(this.ls_1);
  var board = this.hs_1.xf_1;
  var tmp0_safe_receiver = board.fe_1;
  var tmp = tmp0_safe_receiver;
  if ((tmp == null ? null : new Card(tmp)) == null)
    null;
  else {
    var tmp_0 = tmp0_safe_receiver;
    // Inline function 'kotlin.let' call
    var tmp0 = (tmp_0 == null ? null : new Card(tmp_0)).ae_1;
    var tmp2 = layout.rj_1.ek_1;
    var py = layout.rj_1.fk_1;
    this.ms_1[_Card___get_id__impl__xft0kt(tmp0)] = tmp2;
    this.ns_1[_Card___get_id__impl__xft0kt(tmp0)] = py;
  }
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index = 0;
  var _iterator__ex2g4s = board.ee_1.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var i = checkIndexOverflow(_unary__edvuaz);
    var fan = board.se(i) ? 0.0 : layout.nk(item.l());
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index_0 = 0;
    var _iterator__ex2g4s_0 = item.i();
    while (_iterator__ex2g4s_0.j()) {
      var item_0 = _iterator__ex2g4s_0.k();
      var _unary__edvuaz_0 = index_0;
      index_0 = _unary__edvuaz_0 + 1 | 0;
      var tmp0_0 = checkIndexOverflow(_unary__edvuaz_0);
      var tmp0_1 = item_0.ae_1;
      var tmp2_0 = layout.lk(i);
      var py_0 = layout.ak_1 + fan * tmp0_0;
      this.ms_1[_Card___get_id__impl__xft0kt(tmp0_1)] = tmp2_0;
      this.ns_1[_Card___get_id__impl__xft0kt(tmp0_1)] = py_0;
    }
  }
};
protoOf(Table).zt = function (px, py) {
  var tmp0_elvis_lhs = this.ls_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return Unit_instance;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var layout = tmp;
  release(this);
  var tmp1_safe_receiver = this.ft_1;
  if (tmp1_safe_receiver == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    if (rangeUntil(1.0, 2.7).zc(tmp1_safe_receiver))
      this.ft_1 = 2.7;
    if (tmp1_safe_receiver < 2.7)
      return Unit_instance;
  }
  fill(this.os_1, 0.0);
  this.us_1 = px;
  this.vs_1 = py;
  var tmp_0 = this;
  // Inline function 'kotlin.collections.find' call
  var tmp0 = visibleButtons(this, layout).g1();
  var tmp$ret$3;
  $l$block: {
    // Inline function 'kotlin.collections.firstOrNull' call
    var _iterator__ex2g4s = tmp0.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      if (element.d1().pk(px, py)) {
        tmp$ret$3 = element;
        break $l$block;
      }
    }
    tmp$ret$3 = null;
  }
  var tmp2_safe_receiver = tmp$ret$3;
  tmp_0.ys_1 = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.c1();
  if (!equals(this.ys_1, this.zs_1))
    this.zs_1 = null;
  if (this.ys_1 == null && !this.ks_1 && !this.hs_1.pe() && this.ft_1 == null)
    this.ss_1 = cardsAt(this, px, py);
};
protoOf(Table).au = function (px, py) {
  var tmp0_elvis_lhs = this.ls_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return Unit_instance;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var layout = tmp;
  var tmp1_elvis_lhs = this.ss_1;
  var tmp_0;
  if (tmp1_elvis_lhs == null) {
    return Unit_instance;
  } else {
    tmp_0 = tmp1_elvis_lhs;
  }
  var held = tmp_0;
  var tmp_1;
  if (!this.ts_1) {
    var tmp0 = px - this.us_1;
    // Inline function 'kotlin.math.hypot' call
    var y = py - this.vs_1;
    tmp_1 = hypot(tmp0, y) > 8 * layout.oj_1;
  } else {
    tmp_1 = false;
  }
  if (tmp_1) {
    this.ts_1 = true;
    if (!equals(this.rs_1, held)) {
      play$default(this, Sound_LIFT_getInstance());
    }
    this.rs_1 = null;
  }
  if (!this.ts_1)
    return Unit_instance;
  this.ws_1 = px - this.us_1;
  this.xs_1 = py - this.vs_1;
  placeDragged(this, held);
};
protoOf(Table).bu = function (px, py) {
  var tmp0_elvis_lhs = this.ls_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return Unit_instance;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var layout = tmp;
  this.au(px, py);
  var held = this.ss_1;
  var button = this.ys_1;
  var wasDragging = this.ts_1;
  var target = wasDragging ? dropTarget(this, ensureNotNull(held)) : null;
  release(this);
  if (wasDragging) {
    if (target == null || !play_0(this, ensureNotNull(held), target)) {
      // Inline function 'kotlin.let' call
      var it = pileAt(this, px, py);
      if (!(it == null) && !(it === ensureNotNull(held).mt_1)) {
        play$default(this, Sound_DENY_getInstance());
      }
    }
  } else if (!(button == null)) {
    if (getValue(visibleButtons(this, layout), button).pk(px, py)) {
      press(this, button);
    }
  } else if (!this.ks_1)
    if (this.hs_1.pe()) {
      if (this.bt_1) {
        newDeal(this);
      }
    } else if (this.ft_1 == null) {
      tap(this, held, px, py);
    }
};
protoOf(Table).cu = function () {
  return release(this);
};
protoOf(Table).rt = function () {
  if (!this.ks_1)
    return false;
  this.ks_1 = false;
  this.zs_1 = null;
  if (!this.js_1.equals(this.hs_1.wf_1) && !this.hs_1.fg() && !this.hs_1.pe()) {
    newDeal(this);
  }
  return true;
};
protoOf(Table).du = function (seconds) {
  if (this.ls_1 == null)
    return Infinity;
  if (_get_clockRuns__3srlut(this)) {
    this.hs_1.hg(seconds);
  }
  if (!this.ks_1)
    this.qs_1 = (this.qs_1 + coerceIn_1(seconds, 0.0, 0.25)) % 4.0;
  var dt = this.ct_1 ? coerceIn_1(seconds, 0.0, 0.05) : 0.0;
  // Inline function 'kotlin.math.exp' call
  var x = -dt * 16;
  var blend = 1 - Math.exp(x);
  var dragged = draggedCards(this);
  var moving = false;
  // Inline function 'exa.solitaire.ui.Table.forEachPlace' call
  var layout = ensureNotNull(this.ls_1);
  var board = this.hs_1.xf_1;
  var tmp0_safe_receiver = board.fe_1;
  var tmp = tmp0_safe_receiver;
  if ((tmp == null ? null : new Card(tmp)) == null)
    null;
  else {
    var tmp_0 = tmp0_safe_receiver;
    // Inline function 'kotlin.let' call
    var tmp0 = (tmp_0 == null ? null : new Card(tmp_0)).ae_1;
    var tmp2 = layout.rj_1.ek_1;
    var tmp4 = layout.rj_1.fk_1;
    $l$block: {
      var i = _Card___get_id__impl__xft0kt(tmp0);
      if (dragged.z(new Card(tmp0))) {
        break $l$block;
      }
      if (this.os_1[i] > 0) {
        var waiting = this.os_1[i] > 0.75;
        // Inline function 'kotlin.comparisons.maxOf' call
        var b = this.os_1[i] - dt;
        var tmp$ret$2 = Math.max(0.0, b);
        this.os_1[i] = tmp$ret$2;
        if (waiting && this.os_1[i] <= 0.75) {
          play(this, Sound_DEAL_getInstance(), this.ps_1[i]);
        }
        var rest = 1 - progress(this, tmp0);
        var away = rest * rest * rest;
        this.ms_1[i] = tmp2 + (ensureNotNull(this.ls_1).kk() - ensureNotNull(this.ls_1).pj_1 / 2 - tmp2) * away;
        this.ns_1[i] = tmp4 + (ensureNotNull(this.ls_1).nj_1.hj_1 + ensureNotNull(this.ls_1).qj_1 - tmp4) * away;
        moving = true;
      } else {
        // Inline function 'kotlin.math.abs' call
        var x_0 = tmp2 - this.ms_1[i];
        var tmp_1 = Math.abs(x_0);
        // Inline function 'kotlin.math.abs' call
        var x_1 = tmp4 - this.ns_1[i];
        if (tmp_1 + Math.abs(x_1) > 1.0) {
          var _array__4zh2yp = this.ms_1;
          _array__4zh2yp[i] = _array__4zh2yp[i] + (tmp2 - this.ms_1[i]) * blend;
          var _array__4zh2yp_0 = this.ns_1;
          _array__4zh2yp_0[i] = _array__4zh2yp_0[i] + (tmp4 - this.ns_1[i]) * blend;
          moving = true;
        } else {
          this.ms_1[i] = tmp2;
          this.ns_1[i] = tmp4;
        }
      }
    }
  }
  // Inline function 'kotlin.collections.forEachIndexed' call
  var index = 0;
  var _iterator__ex2g4s = board.ee_1.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var _unary__edvuaz = index;
    index = _unary__edvuaz + 1 | 0;
    var i_0 = checkIndexOverflow(_unary__edvuaz);
    var fan = board.se(i_0) ? 0.0 : layout.nk(item.l());
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index_0 = 0;
    var _iterator__ex2g4s_0 = item.i();
    while (_iterator__ex2g4s_0.j()) {
      var item_0 = _iterator__ex2g4s_0.k();
      var _unary__edvuaz_0 = index_0;
      index_0 = _unary__edvuaz_0 + 1 | 0;
      var tmp0_0 = checkIndexOverflow(_unary__edvuaz_0);
      var tmp0_1 = item_0.ae_1;
      var tmp2_0 = layout.lk(i_0);
      var tmp4_0 = layout.ak_1 + fan * tmp0_0;
      $l$block_0: {
        var i_1 = _Card___get_id__impl__xft0kt(tmp0_1);
        if (dragged.z(new Card(tmp0_1))) {
          break $l$block_0;
        }
        if (this.os_1[i_1] > 0) {
          var waiting_0 = this.os_1[i_1] > 0.75;
          // Inline function 'kotlin.comparisons.maxOf' call
          var b_0 = this.os_1[i_1] - dt;
          var tmp$ret$8 = Math.max(0.0, b_0);
          this.os_1[i_1] = tmp$ret$8;
          if (waiting_0 && this.os_1[i_1] <= 0.75) {
            play(this, Sound_DEAL_getInstance(), this.ps_1[i_1]);
          }
          var rest_0 = 1 - progress(this, tmp0_1);
          var away_0 = rest_0 * rest_0 * rest_0;
          this.ms_1[i_1] = tmp2_0 + (ensureNotNull(this.ls_1).kk() - ensureNotNull(this.ls_1).pj_1 / 2 - tmp2_0) * away_0;
          this.ns_1[i_1] = tmp4_0 + (ensureNotNull(this.ls_1).nj_1.hj_1 + ensureNotNull(this.ls_1).qj_1 - tmp4_0) * away_0;
          moving = true;
        } else {
          // Inline function 'kotlin.math.abs' call
          var x_2 = tmp2_0 - this.ms_1[i_1];
          var tmp_2 = Math.abs(x_2);
          // Inline function 'kotlin.math.abs' call
          var x_3 = tmp4_0 - this.ns_1[i_1];
          if (tmp_2 + Math.abs(x_3) > 1.0) {
            var _array__4zh2yp_1 = this.ms_1;
            _array__4zh2yp_1[i_1] = _array__4zh2yp_1[i_1] + (tmp2_0 - this.ms_1[i_1]) * blend;
            var _array__4zh2yp_2 = this.ns_1;
            _array__4zh2yp_2[i_1] = _array__4zh2yp_2[i_1] + (tmp4_0 - this.ns_1[i_1]) * blend;
            moving = true;
          } else {
            this.ms_1[i_1] = tmp2_0;
            this.ns_1[i_1] = tmp4_0;
          }
        }
      }
    }
  }
  if (!(this.zs_1 == null)) {
    this.at_1 = this.at_1 - seconds;
    if (this.at_1 <= 0)
      this.zs_1 = null;
  }
  var _iterator__ex2g4s_1 = this.dt_1.i();
  while (_iterator__ex2g4s_1.j()) {
    var wave = _iterator__ex2g4s_1.k();
    if (wave.qt_1 >= 0) {
      wave.qt_1 = wave.qt_1 + dt;
    } else {
      var tmp0_2 = this.hs_1.xf_1.ee_1.q(wave.ot_1);
      var tmp$ret$16;
      $l$block_2: {
        // Inline function 'kotlin.collections.all' call
        var tmp_3;
        if (isInterface(tmp0_2, Collection)) {
          tmp_3 = tmp0_2.r();
        } else {
          tmp_3 = false;
        }
        if (tmp_3) {
          tmp$ret$16 = true;
          break $l$block_2;
        }
        var _iterator__ex2g4s_2 = tmp0_2.i();
        while (_iterator__ex2g4s_2.j()) {
          var element = _iterator__ex2g4s_2.k();
          var p0 = element.ae_1;
          if (!isResting(this, p0)) {
            tmp$ret$16 = false;
            break $l$block_2;
          }
        }
        tmp$ret$16 = true;
      }
      if (tmp$ret$16) {
        wave.qt_1 = 0.0;
        play$default(this, Sound_STACK_getInstance());
      }
    }
  }
  removeAll(this.dt_1, Table$tick$lambda);
  // Inline function 'kotlin.collections.isNotEmpty' call
  if (!this.dt_1.r())
    moving = true;
  if (!moving && this.et_1) {
    this.et_1 = false;
    play$default(this, Sound_WIN_getInstance());
  }
  if (!moving && !this.ks_1 && this.ft_1 == null && this.hs_1.xf_1.re()) {
    lose(this);
  }
  var tmp0_safe_receiver_0 = this.ft_1;
  if (tmp0_safe_receiver_0 == null)
    null;
  else {
    // Inline function 'kotlin.let' call
    $l$block_3: {
      if (tmp0_safe_receiver_0 >= 2.7) {
        break $l$block_3;
      }
      this.ft_1 = tmp0_safe_receiver_0 + dt;
      if (tmp0_safe_receiver_0 < 0.5 && tmp0_safe_receiver_0 + dt >= 0.5) {
        play$default(this, Sound_SHATTER_getInstance());
      }
      moving = true;
    }
  }
  this.ct_1 = moving || this.bt_1 === moving;
  this.bt_1 = !moving;
  return this.ct_1 ? 0.0 : !this.ks_1 ? 0.025 : !(this.zs_1 == null) ? this.at_1 : Infinity;
};
protoOf(Table).eu = function (p) {
  var tmp0_elvis_lhs = this.ls_1;
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return Unit_instance;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var layout = tmp;
  var tmp1_elvis_lhs = this.ft_1;
  var breaking = (tmp1_elvis_lhs == null ? 0.0 : tmp1_elvis_lhs) - 0.5;
  if (breaking < 0) {
    drawTable(this, p, layout);
  } else {
    drawLost(this, p, layout);
  }
  if (this.ks_1) {
    drawMenu(this, p, layout);
  }
  glass(p, layout.nj_1.gj_1, layout.nj_1.hj_1, layout.oj_1);
  var shatter = this.gt_1;
  if (!(shatter == null) && breaking >= 0 && breaking < 2.2) {
    var tmp_0 = shatter.cs(breaking);
    p.rk(shatter, layout.nj_1.gj_1, layout.nj_1.hj_1, tmp_0, Table$draw$lambda(this, p, layout));
  }
};
function touch($this, event, act) {
  if (!(event instanceof PointerEvent))
    THROW_CCE();
  if (!event.isPrimary)
    return Unit_instance;
  if (!(event.type === 'pointermove')) {
    $this.iu_1.uu();
  }
  if (event.type === 'pointerdown') {
    $this.fu_1.setPointerCapture(event.pointerId);
  }
  advance($this);
  var box = $this.fu_1.getBoundingClientRect();
  var x = (event.clientX - box.left) * $this.lu_1;
  var y = (event.clientY - box.top) * $this.lu_1;
  if ($this.mu_1)
    act(y, $this.fu_1.width - x);
  else
    act(x, y);
  redraw($this);
}
function resize($this) {
  var box = $this.fu_1.getBoundingClientRect();
  if (box.width === 0.0 || box.height === 0.0)
    return Unit_instance;
  $this.lu_1 = window.devicePixelRatio;
  $this.fu_1.width = roundToInt(box.width * $this.lu_1);
  $this.fu_1.height = roundToInt(box.height * $this.lu_1);
  $this.mu_1 = (box.height > box.width && window.matchMedia('(pointer: coarse)').matches);
  var style = window.getComputedStyle(ensureNotNull(document.getElementById('edges')));
  // Inline function 'kotlin.collections.map' call
  var this_0 = $this.mu_1 ? listOf_0(['top', 'right', 'bottom', 'left']) : listOf_0(['left', 'top', 'right', 'bottom']);
  // Inline function 'kotlin.collections.mapTo' call
  var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
  var _iterator__ex2g4s = this_0.i();
  while (_iterator__ex2g4s.j()) {
    var item = _iterator__ex2g4s.k();
    var tmp$ret$0 = resize$edge(style, item);
    destination.g(tmp$ret$0);
  }
  // Inline function 'kotlin.collections.component1' call
  var left = destination.q(0);
  // Inline function 'kotlin.collections.component2' call
  var top = destination.q(1);
  // Inline function 'kotlin.collections.component3' call
  var right = destination.q(2);
  // Inline function 'kotlin.collections.component4' call
  var bottom = destination.q(3);
  var _destruct__k2r9zo = $this.mu_1 ? to($this.fu_1.height, $this.fu_1.width) : to($this.fu_1.width, $this.fu_1.height);
  var width = _destruct__k2r9zo.z6();
  var height = _destruct__k2r9zo.a7();
  var across = width / $this.lu_1 - left - right;
  var down = height / $this.lu_1 - top - bottom;
  var tmp0 = across / 640;
  // Inline function 'kotlin.math.min' call
  var b = down / 360;
  var fit = Math.min(tmp0, b);
  var tmp;
  if (fit < 1) {
    tmp = fit;
  } else {
    var tmp0_0 = across / 1000;
    // Inline function 'kotlin.math.min' call
    var b_0 = down / 480;
    // Inline function 'kotlin.math.max' call
    var b_1 = Math.min(tmp0_0, b_0);
    tmp = Math.max(1.0, b_1);
  }
  var scale = tmp;
  $this.ku_1.yt(new Screen(width, height, resize$px($this, scale), resize$px($this, left), resize$px($this, top), resize$px($this, right), resize$px($this, bottom)));
  redraw($this);
}
function advance($this) {
  var now = window.performance.now();
  var seconds = $this.ou_1 || $this.nu_1 === 0.0 ? 0.0 : (now - $this.nu_1) / 1000;
  $this.nu_1 = now;
  return $this.ku_1.du(seconds);
}
function redraw($this) {
  window.clearTimeout($this.qu_1);
  if ($this.pu_1 === 0) {
    var tmp = $this;
    var tmp_0 = window;
    tmp.pu_1 = tmp_0.requestAnimationFrame(App$redraw$lambda($this));
  }
}
function draw($this) {
  $this.pu_1 = 0;
  var next = advance($this);
  if ($this.mu_1) {
    $this.gu_1.setTransform(0.0, 1.0, -1.0, 0.0, $this.fu_1.width, 0.0);
  } else {
    $this.gu_1.setTransform(1.0, 0.0, 0.0, 1.0, 0.0, 0.0);
  }
  $this.ku_1.eu($this.hu_1);
  if (!$this.ou_1 && next !== Infinity)
    if (next <= 0.0) {
      redraw($this);
    } else {
      var tmp = $this;
      var tmp_0 = window;
      tmp.qu_1 = tmp_0.setTimeout(App$draw$lambda($this), numberToInt(next * 1000));
    }
}
function pause($this) {
  advance($this);
  $this.ou_1 = true;
  save($this);
}
function resume($this) {
  if (!$this.ou_1)
    return Unit_instance;
  advance($this);
  $this.ou_1 = false;
  redraw($this);
}
function changed($this) {
  save($this);
  $this.ju_1.av($this.ku_1.js_1);
}
function save($this) {
  store($this, 'game', $this.ku_1.hs_1.ig());
  store($this, 'rules', $this.ku_1.js_1.jg());
  var tmp = $this.ku_1.is_1;
  store($this, 'muted', joinToString_0(tmp, ',', VOID, VOID, VOID, VOID, App$save$lambda));
  // Inline function 'kotlin.collections.iterator' call
  var _iterator__ex2g4s = $this.ku_1.ds_1.g1().i();
  while (_iterator__ex2g4s.j()) {
    var _destruct__k2r9zo = _iterator__ex2g4s.k();
    // Inline function 'kotlin.collections.component1' call
    var rules = _destruct__k2r9zo.c1();
    // Inline function 'kotlin.collections.component2' call
    var stats = _destruct__k2r9zo.d1();
    store($this, 'stats-' + rules.jg(), stats.ig());
  }
}
function load($this, name) {
  var tmp;
  try {
    tmp = window.localStorage.getItem('exa-' + name);
  } catch ($p) {
    var tmp_0;
    if ($p instanceof Error) {
      var _unused_var__etf5q3 = $p;
      tmp_0 = null;
    } else {
      throw $p;
    }
    tmp = tmp_0;
  }
  return tmp;
}
function store($this, name, value) {
  var tmp;
  try {
    window.localStorage.setItem('exa-' + name, value);
    tmp = Unit_instance;
  } catch ($p) {
    var tmp_0;
    if ($p instanceof Error) {
      var _unused_var__etf5q3 = $p;
      tmp_0 = Unit_instance;
    } else {
      throw $p;
    }
    tmp = tmp_0;
  }
  return tmp;
}
function resize$edge(style, side) {
  var tmp0_elvis_lhs = toDoubleOrNull(removeSuffix(style.getPropertyValue('padding-' + side), 'px'));
  return tmp0_elvis_lhs == null ? 0.0 : tmp0_elvis_lhs;
}
function resize$px(this$0, length) {
  return length * this$0.lu_1;
}
function Speaker$add$ref(p0) {
  var l = function (_this__u8e3s4, p0_0) {
    p0.bv(_this__u8e3s4, p0_0);
    return Unit_instance;
  };
  l.callableName = 'add';
  return l;
}
function Background$deal$ref(p0) {
  var l = function (_this__u8e3s4) {
    return p0.cv(_this__u8e3s4);
  };
  l.callableName = 'deal';
  return l;
}
function Speaker$play$ref(p0) {
  var l = function (_this__u8e3s4, p0_0) {
    p0.dv(_this__u8e3s4, p0_0);
    return Unit_instance;
  };
  l.callableName = 'play';
  return l;
}
function App$changed$ref(p0) {
  var l = function () {
    var tmp0 = p0;
    changed(tmp0);
    return Unit_instance;
  };
  l.callableName = 'changed';
  return l;
}
function App$lambda$lambda(this$0) {
  return function (x, y) {
    this$0.ku_1.zt(x, y);
    return Unit_instance;
  };
}
function App$lambda(this$0) {
  return function (event) {
    touch(this$0, event, App$lambda$lambda(this$0));
    return Unit_instance;
  };
}
function App$lambda$lambda_0(this$0) {
  return function (x, y) {
    this$0.ku_1.au(x, y);
    return Unit_instance;
  };
}
function App$lambda_0(this$0) {
  return function (event) {
    touch(this$0, event, App$lambda$lambda_0(this$0));
    return Unit_instance;
  };
}
function App$lambda$lambda_1(this$0) {
  return function (x, y) {
    this$0.ku_1.bu(x, y);
    return Unit_instance;
  };
}
function App$lambda_1(this$0) {
  return function (event) {
    touch(this$0, event, App$lambda$lambda_1(this$0));
    return Unit_instance;
  };
}
function App$lambda$lambda_2(this$0) {
  return function (_unused_var__etf5q3, _unused_var__etf5q3_0) {
    this$0.ku_1.cu();
    return Unit_instance;
  };
}
function App$lambda_2(this$0) {
  return function (event) {
    touch(this$0, event, App$lambda$lambda_2(this$0));
    return Unit_instance;
  };
}
function App$lambda_3(it) {
  it.preventDefault();
  return Unit_instance;
}
function App$lambda_4(this$0) {
  return function (event) {
    var tmp;
    var tmp_0;
    if ((event instanceof KeyboardEvent ? event : THROW_CCE()).key === 'Escape') {
      tmp_0 = this$0.ku_1.rt();
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      redraw(this$0);
      tmp = Unit_instance;
    }
    return Unit_instance;
  };
}
function App$lambda_5(this$0) {
  return function (it) {
    resize(this$0);
    return Unit_instance;
  };
}
function App$lambda_6(this$0) {
  return function (it) {
    var tmp;
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_0 = document.hidden;
    if ((!(tmp_0 == null) ? typeof tmp_0 === 'boolean' : false) ? tmp_0 : THROW_CCE()) {
      pause(this$0);
      tmp = Unit_instance;
    } else {
      resume(this$0);
      tmp = Unit_instance;
    }
    return Unit_instance;
  };
}
function App$lambda_7(this$0) {
  return function (it) {
    pause(this$0);
    return Unit_instance;
  };
}
function App$lambda_8(this$0) {
  return function (it) {
    resume(this$0);
    return Unit_instance;
  };
}
function App$redraw$lambda(this$0) {
  return function (it) {
    draw(this$0);
    return Unit_instance;
  };
}
function App$draw$lambda(this$0) {
  return function () {
    redraw(this$0);
    return Unit_instance;
  };
}
function App$save$lambda(it) {
  return it.h1_1;
}
function App() {
  var tmp = this;
  var tmp_0 = document.getElementById('screen');
  tmp.fu_1 = tmp_0 instanceof HTMLCanvasElement ? tmp_0 : THROW_CCE();
  var tmp_1 = this;
  var tmp_2 = this.fu_1.getContext('2d');
  tmp_1.gu_1 = tmp_2 instanceof CanvasRenderingContext2D ? tmp_2 : THROW_CCE();
  this.hu_1 = new WebPainter(this.gu_1);
  this.iu_1 = new Speaker();
  var tmp_3 = this;
  tmp_3.ju_1 = new Background(Speaker$add$ref(this.iu_1));
  var tmp_4 = this;
  var tmp0_safe_receiver = load(this, 'game');
  var tmp_5;
  if (tmp0_safe_receiver == null) {
    tmp_5 = null;
  } else {
    // Inline function 'kotlin.let' call
    tmp_5 = Companion_instance_14.rf(tmp0_safe_receiver);
  }
  var tmp1_elvis_lhs = tmp_5;
  var tmp_6 = tmp1_elvis_lhs == null ? this.ju_1.cv(new Rules()) : tmp1_elvis_lhs;
  // Inline function 'kotlin.collections.associateWith' call
  var this_0 = Companion_getInstance_16().sf_1;
  var result = LinkedHashMap_init_$Create$_0(coerceAtLeast_0(mapCapacity(collectionSizeOrDefault(this_0, 10)), 16));
  // Inline function 'kotlin.collections.associateWithTo' call
  var _iterator__ex2g4s = this_0.i();
  while (_iterator__ex2g4s.j()) {
    var element = _iterator__ex2g4s.k();
    var tmp0_safe_receiver_0 = load(this, 'stats-' + element.jg());
    var tmp_7;
    if (tmp0_safe_receiver_0 == null) {
      tmp_7 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_7 = Companion_instance_17.rf(tmp0_safe_receiver_0);
    }
    var tmp1_elvis_lhs_0 = tmp_7;
    var tmp$ret$4 = tmp1_elvis_lhs_0 == null ? new Stats() : tmp1_elvis_lhs_0;
    result.d3(element, tmp$ret$4);
  }
  var tmp_8 = result;
  var tmp2_elvis_lhs = Companion_getInstance_16().uf(load(this, 'rules'));
  var tmp_9 = tmp2_elvis_lhs == null ? new Rules() : tmp2_elvis_lhs;
  // Inline function 'kotlin.text.orEmpty' call
  var tmp0_elvis_lhs = load(this, 'muted');
  var tmp$ret$7 = tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs;
  // Inline function 'kotlin.collections.mapNotNull' call
  var tmp0 = split(tmp$ret$7, [',']);
  // Inline function 'kotlin.collections.mapNotNullTo' call
  var destination = ArrayList_init_$Create$();
  // Inline function 'kotlin.collections.forEach' call
  var _iterator__ex2g4s_0 = tmp0.i();
  while (_iterator__ex2g4s_0.j()) {
    var element_0 = _iterator__ex2g4s_0.k();
    // Inline function 'kotlin.collections.find' call
    var tmp0_0 = get_entries_2();
    var tmp$ret$9;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s_1 = tmp0_0.i();
      while (_iterator__ex2g4s_1.j()) {
        var element_1 = _iterator__ex2g4s_1.k();
        if (element_1.h1_1 === element_0) {
          tmp$ret$9 = element_1;
          break $l$block;
        }
      }
      tmp$ret$9 = null;
    }
    var tmp0_safe_receiver_1 = tmp$ret$9;
    if (tmp0_safe_receiver_1 == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      destination.g(tmp0_safe_receiver_1);
    }
  }
  var tmp_10 = toSet(destination);
  var tmp_11 = Background$deal$ref(this.ju_1);
  var tmp_12 = Speaker$play$ref(this.iu_1);
  tmp_4.ku_1 = new Table(tmp_6, tmp_8, tmp_9, tmp_10, tmp_11, tmp_12, App$changed$ref(this));
  this.lu_1 = 1.0;
  this.mu_1 = false;
  this.nu_1 = 0.0;
  this.ou_1 = false;
  this.pu_1 = 0;
  this.qu_1 = 0;
  changed(this);
  this.fu_1.addEventListener('pointerdown', App$lambda(this));
  this.fu_1.addEventListener('pointermove', App$lambda_0(this));
  this.fu_1.addEventListener('pointerup', App$lambda_1(this));
  this.fu_1.addEventListener('pointercancel', App$lambda_2(this));
  var _iterator__ex2g4s_2 = listOf_0(['touchstart', 'touchmove', 'contextmenu']).i();
  while (_iterator__ex2g4s_2.j()) {
    var type = _iterator__ex2g4s_2.k();
    this.fu_1.addEventListener(type, App$lambda_3, {passive: false});
  }
  var tmp_13 = window;
  tmp_13.addEventListener('keydown', App$lambda_4(this));
  var tmp_14 = window;
  tmp_14.addEventListener('resize', App$lambda_5(this));
  var tmp_15 = document;
  tmp_15.addEventListener('visibilitychange', App$lambda_6(this));
  var tmp_16 = window;
  tmp_16.addEventListener('pagehide', App$lambda_7(this));
  var tmp_17 = window;
  tmp_17.addEventListener('pageshow', App$lambda_8(this));
  resize(this);
}
function newGame(rules) {
  // Inline function 'kotlin.also' call
  var this_0 = new Game(Deal_instance.qf(Default_getInstance().ic(1000000), rules), rules);
  this_0.dg();
  return this_0;
}
function serve() {
  var self_0 = self;
  self_0.onmessage = serve$lambda(self_0);
}
function makeSounds($this) {
  var tmp0_elvis_lhs = firstOrNull($this.yu_1);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return Unit_instance;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var sound = tmp;
  // Inline function 'kotlin.collections.minusAssign' call
  $this.yu_1.d2(sound);
  var tmp_0 = window;
  tmp_0.setTimeout(Background$makeSounds$lambda($this, sound), 100);
}
function Background$lambda(this$0) {
  return function (event) {
    // Inline function 'kotlin.js.asDynamic' call
    var data = event.data;
    // Inline function 'kotlin.collections.find' call
    var tmp0 = this$0.yu_1;
    var tmp$ret$2;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.i();
      while (_iterator__ex2g4s.j()) {
        var element = _iterator__ex2g4s.k();
        if (equals(element.h1_1, data.sound)) {
          tmp$ret$2 = element;
          break $l$block;
        }
      }
      tmp$ret$2 = null;
    }
    var sound = tmp$ret$2;
    var tmp;
    if (!(sound == null)) {
      // Inline function 'kotlin.collections.minusAssign' call
      this$0.yu_1.d2(sound);
      var tmp_0 = data.samples;
      tmp = this$0.vu_1(sound, (!(tmp_0 == null) ? isShortArray(tmp_0) : false) ? tmp_0 : THROW_CCE());
    } else if (data.rules != undefined) {
      var tmp_1 = Companion_getInstance_16();
      var tmp_2 = data.rules;
      var rules = ensureNotNull(tmp_1.uf((!(tmp_2 == null) ? typeof tmp_2 === 'string' : false) ? tmp_2 : THROW_CCE()));
      var tmp0_0 = this$0.wu_1;
      var tmp_3 = data.deal;
      var tmp_4 = (!(tmp_3 == null) ? typeof tmp_3 === 'number' : false) ? tmp_3 : THROW_CCE();
      var tmp_5 = data.target;
      // Inline function 'kotlin.collections.set' call
      var value = new Game(tmp_4, rules, (tmp_5 == null ? true : typeof tmp_5 === 'number') ? tmp_5 : THROW_CCE());
      tmp0_0.d3(rules, value);
      // Inline function 'kotlin.collections.minusAssign' call
      this$0.xu_1.d2(rules);
      tmp = Unit_instance;
    }
    return Unit_instance;
  };
}
function Background$lambda_0(this$0) {
  return function () {
    this$0.zu_1 = null;
    makeSounds(this$0);
    return Unit_instance;
  };
}
function Background$makeSounds$lambda(this$0, $sound) {
  return function () {
    this$0.vu_1($sound, $sound.di());
    makeSounds(this$0);
    return Unit_instance;
  };
}
function Background(onSound) {
  this.vu_1 = onSound;
  this.wu_1 = HashMap_init_$Create$();
  this.xu_1 = HashSet_init_$Create$();
  this.yu_1 = toMutableSet(get_entries_1());
  var tmp = this;
  var tmp_0;
  try {
    tmp_0 = new Worker('game.js', {type: 'module'});
  } catch ($p) {
    var tmp_1;
    if ($p instanceof Error) {
      var _unused_var__etf5q3 = $p;
      tmp_1 = null;
    } else {
      throw $p;
    }
    tmp_0 = tmp_1;
  }
  tmp.zu_1 = tmp_0;
  var tmp0_safe_receiver = this.zu_1;
  if (tmp0_safe_receiver == null)
    null;
  else {
    tmp0_safe_receiver.onmessage = Background$lambda(this);
  }
  var tmp1_safe_receiver = this.zu_1;
  var tmp_2;
  if (tmp1_safe_receiver == null) {
    tmp_2 = null;
  } else {
    // Inline function 'kotlin.js.asDynamic' call
    tmp_2 = tmp1_safe_receiver;
  }
  var tmp2_safe_receiver = tmp_2;
  if (tmp2_safe_receiver == null)
    null;
  else {
    tmp2_safe_receiver.onerror = Background$lambda_0(this);
  }
  if (this.zu_1 == null) {
    makeSounds(this);
  } else {
    var _iterator__ex2g4s = get_entries_1().i();
    while (_iterator__ex2g4s.j()) {
      var sound = _iterator__ex2g4s.k();
      var tmp3_safe_receiver = this.zu_1;
      if (tmp3_safe_receiver == null)
        null;
      else {
        tmp3_safe_receiver.postMessage(json([to('sound', sound.h1_1)]));
      }
    }
  }
}
protoOf(Background).av = function (rules) {
  var tmp;
  var tmp_0;
  // Inline function 'kotlin.collections.contains' call
  // Inline function 'kotlin.collections.containsKey' call
  var this_0 = this.wu_1;
  if (!(isInterface(this_0, KtMap) ? this_0 : THROW_CCE()).e1(rules)) {
    tmp_0 = !(this.zu_1 == null);
  } else {
    tmp_0 = false;
  }
  if (tmp_0) {
    tmp = this.xu_1.g(rules);
  } else {
    tmp = false;
  }
  if (tmp) {
    var tmp0_safe_receiver = this.zu_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.postMessage(json([to('rules', rules.jg())]));
    }
  }
};
protoOf(Background).cv = function (rules) {
  var tmp0_elvis_lhs = this.wu_1.u3(rules);
  var game = tmp0_elvis_lhs == null ? newGame(rules) : tmp0_elvis_lhs;
  this.av(rules);
  return game;
};
function serve$lambda($self) {
  return function (event) {
    // Inline function 'kotlin.collections.find' call
    var tmp0 = get_entries_1();
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.i();
      while (_iterator__ex2g4s.j()) {
        var element = _iterator__ex2g4s.k();
        if (equals(element.h1_1, event.data.sound)) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    var sound = tmp$ret$1;
    var tmp;
    if (!(sound == null)) {
      tmp = $self.postMessage(json([to('sound', sound.h1_1), to('samples', sound.di())]));
    } else {
      var tmp_0 = Companion_getInstance_16();
      var tmp_1 = event.data.rules;
      var game = newGame(ensureNotNull(tmp_0.uf((!(tmp_1 == null) ? typeof tmp_1 === 'string' : false) ? tmp_1 : THROW_CCE())));
      tmp = $self.postMessage(json([to('rules', game.wf_1.jg()), to('deal', game.vf_1), to('target', game.dg())]));
    }
    return tmp;
  };
}
function main() {
  var tmp = typeof document === 'undefined';
  if ((!(tmp == null) ? typeof tmp === 'boolean' : false) ? tmp : THROW_CCE())
    return serve();
  // Inline function 'kotlin.js.asDynamic' call
  var tmp$ret$0 = document;
  var tmp_0 = main$lambda;
  tmp$ret$0.fonts.load('20px VT323').then(tmp_0, main$lambda_0);
  try {
    var tmp_1 = window.navigator.serviceWorker.register('sw.js');
    tmp_1.catch(main$lambda_1);
  } catch ($p) {
    if ($p instanceof Error) {
      var _unused_var__etf5q3 = $p;
    } else {
      throw $p;
    }
  }
}
function main$lambda() {
  return new App();
}
function main$lambda_0() {
  return new App();
}
function main$lambda_1(it) {
  return Unit_instance;
}
function mainWrapper() {
  main();
}
function Speaker$wake$lambda() {
  return Unit_instance;
}
function Speaker$wake$lambda_0() {
  return Unit_instance;
}
function Speaker() {
  this.ru_1 = null;
  this.su_1 = HashMap_init_$Create$();
  this.tu_1 = HashMap_init_$Create$();
}
protoOf(Speaker).bv = function (sound, samples) {
  // Inline function 'kotlin.collections.set' call
  this.su_1.d3(sound, samples);
};
protoOf(Speaker).uu = function () {
  if (this.ru_1 == null) {
    // Inline function 'kotlin.js.asDynamic' call
    var session = window.navigator.audioSession;
    if (session != undefined)
      session.type = 'ambient';
    var tmp = this;
    var tmp_0;
    try {
      tmp_0 = new AudioContext();
    } catch ($p) {
      var tmp_1;
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
        return Unit_instance;
      } else {
        throw $p;
      }
    }
    tmp.ru_1 = tmp_0;
  }
  if (this.ru_1.state != 'running') {
    var tmp_2 = Speaker$wake$lambda;
    this.ru_1.resume().then(tmp_2, Speaker$wake$lambda_0);
  }
};
protoOf(Speaker).dv = function (sound, pitch) {
  if (this.ru_1 == null || this.ru_1.state != 'running')
    return Unit_instance;
  var tmp0_elvis_lhs = this.su_1.f1(sound);
  var tmp;
  if (tmp0_elvis_lhs == null) {
    return Unit_instance;
  } else {
    tmp = tmp0_elvis_lhs;
  }
  var samples = tmp;
  // Inline function 'kotlin.collections.getOrPut' call
  var this_0 = this.tu_1;
  var value = this_0.f1(sound);
  var tmp_0;
  if (value == null) {
    var made = this.ru_1.createBuffer(1, samples.length, 22050);
    var data = made.getChannelData(0);
    var inductionVariable = 0;
    var last = samples.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        data[i] = samples[i] / 32768.0;
      }
       while (inductionVariable <= last);
    var answer = made;
    this_0.d3(sound, answer);
    tmp_0 = answer;
  } else {
    tmp_0 = value;
  }
  var buffer = tmp_0;
  var source = this.ru_1.createBufferSource();
  source.buffer = buffer;
  source.playbackRate.value = pitch;
  source.connect(this.ru_1.destination);
  source.start();
};
function css($this, color) {
  // Inline function 'kotlin.collections.getOrPut' call
  var this_0 = $this.fv_1;
  var value = this_0.f1(color);
  var tmp;
  if (value == null) {
    var answer = 'rgba(' + ((color >>> 16 | 0) & 255) + ',' + ((color >>> 8 | 0) & 255) + ',' + (color & 255) + ',' + (color >>> 24 | 0) / 255.0 + ')';
    this_0.d3(color, answer);
    tmp = answer;
  } else {
    tmp = value;
  }
  return tmp;
}
function canvas($this, w, h, draw) {
  var tmp = document.createElement('canvas');
  var canvas = tmp instanceof HTMLCanvasElement ? tmp : THROW_CCE();
  // Inline function 'kotlin.math.ceil' call
  var tmp$ret$0 = Math.ceil(w);
  canvas.width = numberToInt(tmp$ret$0);
  // Inline function 'kotlin.math.ceil' call
  var tmp$ret$1 = Math.ceil(h);
  canvas.height = numberToInt(tmp$ret$1);
  var screen = $this.ev_1;
  var tmp_0 = $this;
  var tmp_1 = canvas.getContext('2d');
  tmp_0.ev_1 = tmp_1 instanceof CanvasRenderingContext2D ? tmp_1 : THROW_CCE();
  draw();
  $this.ev_1 = screen;
  return canvas;
}
function WebPainter$shape$path$1($path) {
  this.kv_1 = $path;
}
protoOf(WebPainter$shape$path$1).dr = function (x, y) {
  return this.kv_1.moveTo(x, y);
};
protoOf(WebPainter$shape$path$1).er = function (x, y) {
  return this.kv_1.lineTo(x, y);
};
protoOf(WebPainter$shape$path$1).hr = function (x1, y1, x2, y2, x, y) {
  return this.kv_1.bezierCurveTo(x1, y1, x2, y2, x, y);
};
protoOf(WebPainter$shape$path$1).fr = function () {
  return this.kv_1.closePath();
};
function WebPainter$still$lambda($draw) {
  return function () {
    $draw(0.0, 0.0);
    return Unit_instance;
  };
}
function WebPainter(g) {
  this.ev_1 = g;
  this.fv_1 = HashMap_init_$Create$();
  this.gv_1 = HashMap_init_$Create$();
  this.hv_1 = HashMap_init_$Create$();
  this.iv_1 = null;
  this.jv_1 = null;
}
protoOf(WebPainter).cj = function (x, y, w, h, radius, color, bottom) {
  var tmp = this.ev_1;
  var tmp_0;
  if (color === bottom) {
    tmp_0 = css(this, color);
  } else {
    // Inline function 'kotlin.apply' call
    var this_0 = this.ev_1.createLinearGradient(0.0, y, 0.0, y + h);
    this_0.addColorStop(0.0, css(this, color));
    this_0.addColorStop(1.0, css(this, bottom));
    tmp_0 = this_0;
  }
  tmp.fillStyle = tmp_0;
  if (radius === 0.0)
    return this.ev_1.fillRect(x, y, w, h);
  this.ev_1.beginPath();
  // Inline function 'kotlin.js.asDynamic' call
  this.ev_1.roundRect(x, y, w, h, radius);
  this.ev_1.fill();
};
protoOf(WebPainter).dj = function (x, y, w, h, radius, thickness, color) {
  this.ev_1.strokeStyle = css(this, color);
  this.ev_1.lineWidth = thickness;
  this.ev_1.beginPath();
  // Inline function 'kotlin.js.asDynamic' call
  this.ev_1.roundRect(x, y, w, h, radius);
  this.ev_1.stroke();
};
protoOf(WebPainter).bj = function (shape, x, y, size, color) {
  // Inline function 'kotlin.collections.getOrPut' call
  var this_0 = this.gv_1;
  var value = this_0.f1(shape);
  var tmp;
  if (value == null) {
    // Inline function 'kotlin.also' call
    var this_1 = new Path2D();
    shape.ir(new WebPainter$shape$path$1(this_1));
    var answer = this_1;
    this_0.d3(shape, answer);
    tmp = answer;
  } else {
    tmp = value;
  }
  var path = tmp;
  this.ev_1.fillStyle = css(this, color);
  this.ev_1.save();
  this.ev_1.translate(x, y);
  this.ev_1.scale(size, size);
  this.ev_1.fill(path);
  this.ev_1.restore();
};
protoOf(WebPainter).qk = function (text, x, y, size, color, align) {
  this.ev_1.fillStyle = css(this, color);
  this.ev_1.font = '' + size + 'px VT323, monospace';
  var tmp = this.ev_1;
  var tmp_0;
  switch (align.i1_1) {
    case 0:
      // Inline function 'org.w3c.dom.LEFT' call

      // Inline function 'kotlin.js.asDynamic' call

      // Inline function 'kotlin.js.unsafeCast' call

      tmp_0 = 'left';
      break;
    case 1:
      // Inline function 'org.w3c.dom.CENTER' call

      // Inline function 'kotlin.js.asDynamic' call

      // Inline function 'kotlin.js.unsafeCast' call

      tmp_0 = 'center';
      break;
    case 2:
      // Inline function 'org.w3c.dom.RIGHT' call

      // Inline function 'kotlin.js.asDynamic' call

      // Inline function 'kotlin.js.unsafeCast' call

      tmp_0 = 'right';
      break;
    default:
      noWhenBranchMatchedException();
      break;
  }
  tmp.textAlign = tmp_0;
  this.ev_1.fillText(text, x, y);
};
protoOf(WebPainter).fj = function (x, y, degrees, squeeze, draw) {
  this.ev_1.save();
  this.ev_1.translate(x, y);
  this.ev_1.rotate(degrees * 3.141592653589793 / 180);
  this.ev_1.scale(squeeze, 1.0);
  this.ev_1.translate(-x, -y);
  draw();
  this.ev_1.restore();
};
protoOf(WebPainter).ii = function (key, x, y, w, h, draw) {
  var tmp0_safe_receiver = this.hv_1.f1(key);
  var tmp;
  if (tmp0_safe_receiver == null) {
    tmp = null;
  } else {
    // Inline function 'kotlin.takeIf' call
    var tmp_0;
    var tmp_1;
    var tmp_2 = tmp0_safe_receiver.width;
    // Inline function 'kotlin.math.ceil' call
    var tmp$ret$0 = Math.ceil(w);
    if (tmp_2 === numberToInt(tmp$ret$0)) {
      var tmp_3 = tmp0_safe_receiver.height;
      // Inline function 'kotlin.math.ceil' call
      var tmp$ret$1 = Math.ceil(h);
      tmp_1 = tmp_3 === numberToInt(tmp$ret$1);
    } else {
      tmp_1 = false;
    }
    if (tmp_1) {
      tmp_0 = tmp0_safe_receiver;
    } else {
      tmp_0 = null;
    }
    tmp = tmp_0;
  }
  var kept = tmp;
  var tmp_4;
  if (kept == null) {
    // Inline function 'kotlin.also' call
    var this_0 = canvas(this, w, h, WebPainter$still$lambda(draw));
    // Inline function 'kotlin.collections.set' call
    this.hv_1.d3(key, this_0);
    tmp_4 = this_0;
  } else {
    tmp_4 = kept;
  }
  var still = tmp_4;
  var tmp_5 = this.ev_1;
  // Inline function 'kotlin.math.round' call
  var tmp_6 = round(x);
  // Inline function 'kotlin.math.round' call
  var tmp$ret$8 = round(y);
  tmp_5.drawImage(still, tmp_6, tmp$ret$8);
};
protoOf(WebPainter).rk = function (key, width, height, pieces, draw) {
  if (!(this.iv_1 === key)) {
    this.jv_1 = this.ev_1.createPattern(canvas(this, width, height, draw), 'no-repeat');
    this.iv_1 = key;
  }
  var _iterator__ex2g4s = pieces.i();
  while (_iterator__ex2g4s.j()) {
    var piece = _iterator__ex2g4s.k();
    this.ev_1.save();
    this.ev_1.translate(piece.tk_1 + piece.vk_1, piece.uk_1 + piece.wk_1);
    this.ev_1.rotate(piece.xk_1 * 3.141592653589793 / 180);
    this.ev_1.scale(piece.zk_1 * piece.yk_1, piece.zk_1);
    this.ev_1.translate(-piece.tk_1, -piece.uk_1);
    this.ev_1.beginPath();
    var _iterator__ex2g4s_0 = piece.sk_1.i();
    while (_iterator__ex2g4s_0.j()) {
      var _destruct__k2r9zo = _iterator__ex2g4s_0.k();
      var x = _destruct__k2r9zo.z6();
      var y = _destruct__k2r9zo.a7();
      this.ev_1.lineTo(x, y);
    }
    this.ev_1.closePath();
    this.ev_1.fillStyle = this.jv_1;
    this.ev_1.fill();
    if (!((piece.al_1 >>> 24 | 0) === 0)) {
      this.ev_1.fillStyle = css(this, piece.al_1);
      this.ev_1.fill();
    }
    if (!((piece.bl_1 >>> 24 | 0) === 0)) {
      this.ev_1.strokeStyle = css(this, piece.bl_1);
      this.ev_1.lineWidth = height / 600.0;
      this.ev_1.stroke();
    }
    this.ev_1.restore();
  }
};
//region block: post-declaration
protoOf(InternalHashMap).d4 = containsAllEntries;
protoOf(WebPainter).aj = box$default;
protoOf(WebPainter).ej = text$default;
//endregion
//region block: init
Companion_instance = new Companion();
DoubleCompanionObject_instance = new DoubleCompanionObject();
Unit_instance = new Unit();
_stableSortingIsSupported = null;
Companion_instance_2 = new Companion_2();
CompletedContinuation_instance = new CompletedContinuation();
Companion_instance_4 = new Companion_4();
Companion_instance_5 = new Companion_5();
Companion_instance_6 = new Companion_6();
EmptyIterator_instance = new EmptyIterator();
EmptySequence_instance = new EmptySequence();
Key_instance = new Key();
Companion_instance_10 = new Companion_10();
UNINITIALIZED_VALUE_instance = new UNINITIALIZED_VALUE();
Companion_instance_11 = new Companion_11();
Companion_instance_12 = new Companion_12();
Companion_instance_13 = new Companion_13();
Deal_instance = new Deal();
Companion_instance_14 = new Companion_14();
CasualPlayer_instance = new CasualPlayer();
Solver_instance = new Solver();
Companion_instance_17 = new Companion_17();
Companion_instance_18 = new Companion_18();
Colors_instance = new Colors();
Companion_instance_22 = new Companion_22();
//endregion
mainWrapper();

//# sourceMappingURL=exa-solitaire-web.mjs.map
